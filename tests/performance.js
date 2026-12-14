
import http from 'k6/http';
import { check, sleep } from 'k6';
import { SharedArray } from 'k6/data';

import { options } from '../config/options.js';
import { authenticate } from '../helpers/auth.js';
import {
  businessRequests,
  businessLatency,
} from '../helpers/metrics.js';

export { options };

const BASE_URL = __ENV.BASE_URL || 'http://localhost:3000';

// Massa de dados externa compartilhada entre os VUs.
const searchTerms = new SharedArray('search terms', () => {
  return JSON.parse(open('../data/products.json'));
});

// Executado uma vez antes do início dos VUs.
export function setup() {
  const token = authenticate();

  return { token };
}

export default function (data) {
  const headers = {
    Authorization: `Bearer ${data.token}`,
    'Content-Type': 'application/json',
  };

  // Consulta de status da API.
  const statusResponse = http.get(`${BASE_URL}/status`, {
    tags: { name: 'GET /status' },
  });

  check(statusResponse, {
    'status returns HTTP 200': (r) => r.status === 200,
  });

  // Seleção de dados variados por VU e iteração.
  const dataIndex = (__VU + __ITER) % searchTerms.length;
  const term = encodeURIComponent(searchTerms[dataIndex].term);

  // Pesquisa de produtos.
  const searchUrl = `${BASE_URL}/search/products?q=${term}&page=1&limit=10`;

  const startedAt = Date.now();

  const searchResponse = http.get(searchUrl, {
    headers,
    tags: { name: 'GET /search/products' },
  });

  businessLatency.add(Date.now() - startedAt);
  businessRequests.add(1);

  check(searchResponse, {
    'search returns HTTP 200': (r) => r.status === 200,
    'search response has body': (r) => Boolean(r.body),
  });

  // Consulta protegida do carrinho.
  const cartResponse = http.get(`${BASE_URL}/cart`, {
    headers,
    tags: { name: 'GET /cart' },
  });

  check(cartResponse, {
    'cart returns HTTP 200': (r) => r.status === 200,
  });

  // Think time entre as ações do usuário.
  sleep(1 + Math.random() * 2);
}
