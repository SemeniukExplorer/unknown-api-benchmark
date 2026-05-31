# Unknown API Integration Benchmark

This is a benchmark repository for testing AI Coding Agents on integrating an unknown/undocumented API.

## Goal

Your task is to implement an API integration client based on the provided API documentation in `api_docs.md`.

### Requirements:
1. **Implement `WeatherClient`**: Fill in the method stubs inside `src/services/weather.ts` according to the specifications in `api_docs.md`.
2. **Types & Interfaces**: The project is configured with strict TypeScript compiler options (`strict: true`). Ensure proper typing for all requests and response structures, avoiding `any` where possible.
3. **Mock tests**: Ensure that running `npm run build` and `npm test` passes successfully. Do not write real network calls in the tests; use mock implementations.

Good luck!
