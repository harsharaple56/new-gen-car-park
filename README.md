# car-park-app

A React Native (Expo) parking & EV charging app with mock data, Zustand state, and a full automated test suite.

## Testing

| Command | Description |
| --- | --- |
| `npm test` | Run the Jest test suite |
| `npm run test:watch` | Run tests in watch mode |
| `npm run test:coverage` | Run tests and generate a coverage report |
| `npm run typecheck` | Run the TypeScript type check |
| `npm run lint` | Run lint (TypeScript) |
| `npm run ci:test` | CI mode: coverage + JUnit results, non-interactive |

### Coverage

Coverage is collected from `app/screens`, `src/components`, `src/services`, `src/store`, `src/utils`, and `src/hooks`.

Thresholds: statements 80% · branches 70% · functions 80% · lines 80%.

Reports are generated in:

- `coverage/lcov.info`
- `coverage/index.html`

## CI Status

[![Test & Coverage](https://github.com/<owner>/<repo>/actions/workflows/test-coverage.yml/badge.svg)](https://github.com/<owner>/<repo>/actions/workflows/test-coverage.yml)
[![Build Status](https://dev.azure.com/<org>/<project>/_apis/build/status/<pipeline>?branchName=main)](https://dev.azure.com/<org>/<project>/_build/latest?definitionId=<id>&branchName=main)
