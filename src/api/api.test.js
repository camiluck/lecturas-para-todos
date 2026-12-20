import { graphql, http, HttpResponse } from 'msw';
import { server } from '../mocks/server';
import { gqlRequest, graphqlClient } from './graphqlClient';
import { restClient } from './restClient';

describe('cliente REST', () => {
  it('obtiene la lista de usuarios', async () => {
    const users = await restClient.getUsers();
    expect(users).toHaveLength(10);
  });

  it('obtiene un usuario por id', async () => {
    const user = await restClient.getUser(1);
    expect(user.name).toBe('Camila Rojas');
  });

  it('obtiene las estadísticas', async () => {
    const stats = await restClient.getStats();
    expect(stats.totalTitles).toBeGreaterThan(0);
  });

  it('lanza el mensaje del servidor cuando el usuario no existe (404)', async () => {
    await expect(restClient.getUser(999)).rejects.toThrow('Usuario no encontrado');
  });

  it('lanza un mensaje genérico si la respuesta de error no es JSON', async () => {
    server.use(http.get('*/api/stats', () => new HttpResponse('falla', { status: 500 })));
    await expect(restClient.getStats()).rejects.toThrow('Error 500');
  });
});

describe('cliente GraphQL', () => {
  it('obtiene los géneros', async () => {
    const genres = await graphqlClient.getGenres();
    expect(genres.map((g) => g.id)).toContain('fantasia');
  });

  it('obtiene libros por género con un máximo de 10', async () => {
    const result = await graphqlClient.getBooksByGenre('novela');
    expect(result.books).toHaveLength(10);
    expect(result.genre.name).toBe('Novela');
  });

  it('consulta un libro por ISBN', async () => {
    const data = await gqlRequest('query Book($isbn: String!) { book(isbn: $isbn) { title } }', {
      isbn: '978-956-000001-9',
    });
    expect(data.book.title).toBe('La casa de los espíritus');
    const missing = await gqlRequest('query Book($isbn: String!) { book(isbn: $isbn) { title } }', { isbn: 'x' });
    expect(missing.book).toBeNull();
  });

  it('lanza los errores que devuelve GraphQL', async () => {
    await expect(graphqlClient.getBooksByGenre('cocina')).rejects.toThrow('Género "cocina" no existe');
  });

  it('lanza error si la respuesta HTTP falla', async () => {
    server.use(graphql.query('Genres', () => new HttpResponse(null, { status: 500 })));
    await expect(graphqlClient.getGenres()).rejects.toThrow('Error 500 en la consulta GraphQL');
  });
});
