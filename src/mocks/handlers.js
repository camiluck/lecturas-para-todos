// Backend mock con MSW: intercepta las peticiones del navegador (o de Jest)
// y responde como lo haría un servidor real, por REST y por GraphQL.
import { graphql, http, HttpResponse, delay } from 'msw';
import {
  findBook,
  getBookWithAvailability,
  getBooksByGenre,
  getGenres,
  getStats,
  getUserById,
  getUsers,
} from './db';

// Pequeña latencia para que se vean los estados de carga (0 en pruebas)
const LATENCY = typeof process !== 'undefined' && process.env?.JEST_WORKER_ID ? 0 : 300;

export const restHandlers = [
  http.get('*/api/stats', async () => {
    await delay(LATENCY);
    return HttpResponse.json(getStats());
  }),

  http.get('*/api/users', async () => {
    await delay(LATENCY);
    return HttpResponse.json(getUsers());
  }),

  http.get('*/api/users/:id', async ({ params }) => {
    await delay(LATENCY);
    const user = getUserById(params.id);
    if (!user) {
      return HttpResponse.json({ message: 'Usuario no encontrado' }, { status: 404 });
    }
    return HttpResponse.json(user);
  }),
];

export const graphqlHandlers = [
  graphql.query('Genres', async () => {
    await delay(LATENCY);
    return HttpResponse.json({ data: { genres: getGenres() } });
  }),

  graphql.query('BooksByGenre', async ({ variables }) => {
    await delay(LATENCY);
    const result = getBooksByGenre(variables.genre, variables.limit);
    if (!result.genre) {
      return HttpResponse.json({ errors: [{ message: `Género "${variables.genre}" no existe` }] });
    }
    return HttpResponse.json({ data: { booksByGenre: result } });
  }),

  graphql.query('Book', async ({ variables }) => {
    await delay(LATENCY);
    const book = findBook(variables.isbn);
    return HttpResponse.json({ data: { book: book ? getBookWithAvailability(book) : null } });
  }),
];

export const handlers = [...restHandlers, ...graphqlHandlers];
