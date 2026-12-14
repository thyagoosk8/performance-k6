
const closedWorkload = {
  scenarios: {
    closed_workload: {
      executor: 'ramping-vus',
      startVUs: 1,
      stages: [
        { duration: '20s', target: 5 },
        { duration: '40s', target: 5 },
        { duration: '20s', target: 0 },
      ],
      gracefulRampDown: '10s',
    },
  },
};

const openWorkload = {
  scenarios: {
    open_workload: {
      executor: 'ramping-arrival-rate',
      startRate: 5,
      timeUnit: '1s',
      preAllocatedVUs: 10,
      maxVUs: 50,
      stages: [
        { duration: '20s', target: 10 },
        { duration: '40s', target: 20 },
        { duration: '20s', target: 5 },
      ],
    },
  },
};

export const options = {
  ...(
    (__ENV.SCENARIO || 'closed').toLowerCase() === 'open'
      ? openWorkload
      : closedWorkload
  ),

  thresholds: {
    http_req_duration: ['p(95)<400'],
    http_req_failed: ['rate<0.01'],
  },
};
