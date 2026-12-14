
import http from 'k6/http';
import { check } from 'k6';

const BASE_URL = __ENV.BASE_URL || 'http://localhost:3000';

export function authenticate() {
  const email =
    __ENV.TEST_USER_EMAIL || 'admin@ecommerce.local';

  const password =
    __ENV.TEST_USER_PASSWORD || '123456';

  const response = http.post(
    `${BASE_URL}/auth/login`,
    JSON.stringify({
      email,
      password,
    }),
    {
      headers: {
        'Content-Type': 'application/json',
      },
      tags: {
        name: 'POST /auth/login',
      },
    }
  );

  const valid = check(response, {
    'login returns HTTP 200': (r) => r.status === 200,
    'login response contains JWT': (r) =>
      Boolean(r.json('token')),
  });

  if (!valid) {
    throw new Error(
      `Authentication failed. HTTP status: ${response.status}`
    );
  }

  return response.json('token');
}
