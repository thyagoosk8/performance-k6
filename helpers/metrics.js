
import { Counter, Trend } from 'k6/metrics';

// Conta quantas requisições de negócio foram executadas.
export const businessRequests = new Counter(
  'business_requests'
);

// Mede o tempo de resposta das operações de negócio.
export const businessLatency = new Trend(
  'business_latency',
  true
);
