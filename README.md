# performance-k6
Projeto de teste de performance

# Performance Testing - E-commerce API

## 1. Objetivo

Este projeto tem como objetivo realizar testes de performance
utilizando Grafana k6 em uma API de e-commerce.

A implementação contempla diferentes modelos de carga,
métricas de desempenho, validações e integração contínua.

## 2. Tecnologias utilizadas

- Grafana k6
- JavaScript
- Node.js
- GitHub Actions
- API REST

## 3. Estrutura do projeto

```text
performance-k6/
├── config/
│   └── options.js
├── data/
│   └── products.json
├── helpers/
│   ├── auth.js
│   └── metrics.js
├── tests/
│   └── performance.js
├── reports/
├── .github/
│   └── workflows/
│       └── k6.yml
├── .env.example
├── .gitignore
└── README.md
```

## 4. Cenários de performance

### Closed Workload

Utiliza o executor ramping-vus para controlar
a quantidade de usuários virtuais simultâneos.

### Open Workload

Utiliza ramping-arrival-rate para controlar
a taxa de chegada de iterações por segundo.

## 5. Requisitos implementados

| Requisito | Implementação |
|---|---|
| Ramp-up e Ramp-down | config/options.js |
| Think Time | sleep() |
| Checks | check() |
| Thresholds | config/options.js |
| Dados externos | data/products.json |
| SharedArray | tests/performance.js |
| Reutilização de token | setup() |
| Variáveis de ambiente | __ENV |
| Métricas customizadas | helpers/metrics.js |
| Closed Workload | ramping-vus |
| Open Workload | ramping-arrival-rate |
| Modularização | config, data, helpers e tests |
| CI/CD | .github/workflows/k6.yml |

## 6. Thresholds

Foram definidos os seguintes critérios:

- Percentil 95 de resposta inferior a 400 ms.
- Taxa de requisições com falha inferior a 1%.

Esses valores representam os objetivos de desempenho,
não resultados já comprovados.

## 7. Execução local

Inicialize a API de e-commerce:

```bash
npm install
npm start
```

Execute o teste fechado:

```bash
k6 run tests/performance.js
```

Execute o teste aberto:

```bash
SCENARIO=open k6 run tests/performance.js
```

No PowerShell:

```powershell
$env:SCENARIO="open"
k6 run tests/performance.js
```

## 8. Relatórios

Para exportar o resumo:

```bash
k6 run --summary-export=reports/summary.json tests/performance.js
```

Os resultados devem ser obtidos por execução real
e analisados para verificar o atendimento aos thresholds.

## 9. Integração contínua

O GitHub Actions permite executar os testes automaticamente
a cada push na branch main ou manualmente.

## 10. Conclusão

O projeto organiza os testes de performance em módulos,
permitindo avaliar o comportamento da API sob diferentes
modelos de carga e acompanhar indicadores de desempenho.
