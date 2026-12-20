import '@testing-library/jest-dom';
import { server } from './mocks/server';

// Levanta el backend mock (MSW) para todas las pruebas
beforeAll(() => server.listen({ onUnhandledRequest: 'error' }));
afterEach(() => server.resetHandlers());
afterAll(() => server.close());
