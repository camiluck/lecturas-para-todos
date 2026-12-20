// Cliente GraphQL: envía queries por POST a /graphql
import { apiUrl } from './http';

export async function gqlRequest(query, variables = {}) {
  const response = await fetch(apiUrl('/graphql'), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ query, variables }),
  });
  if (!response.ok) {
    throw new Error(`Error ${response.status} en la consulta GraphQL`);
  }
  const { data, errors } = await response.json();
  if (errors?.length) {
    throw new Error(errors.map((e) => e.message).join(', '));
  }
  return data;
}

export const GENRES_QUERY = /* GraphQL */ `
  query Genres {
    genres {
      id
      name
      totalBooks
    }
  }
`;

export const BOOKS_BY_GENRE_QUERY = /* GraphQL */ `
  query BooksByGenre($genre: String!, $limit: Int) {
    booksByGenre(genre: $genre, limit: $limit) {
      total
      genre {
        id
        name
      }
      books {
        isbn
        title
        author
        totalCopies
        borrowedCopies
        availableCopies
        borrowers {
          userId
          name
          loanDate
          dueDate
        }
      }
    }
  }
`;

export const graphqlClient = {
  getGenres: async () => (await gqlRequest(GENRES_QUERY)).genres,
  getBooksByGenre: async (genre, limit = 10) =>
    (await gqlRequest(BOOKS_BY_GENRE_QUERY, { genre, limit })).booksByGenre,
};
