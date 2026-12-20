import { setupStore } from './index';
import { fetchBooksByGenre, fetchGenres, selectGenre } from './booksSlice';
import { fetchStats } from './statsSlice';
import { fetchUserById, fetchUsers, selectFilteredUsers, setSearch } from './usersSlice';

describe('Redux store', () => {
  it('tiene el estado inicial esperado', () => {
    const state = setupStore().getState();
    expect(state.users.listStatus).toBe('idle');
    expect(state.books.selectedGenre).toBeNull();
    expect(state.stats.data).toBeNull();
  });

  it('fetchStats guarda las estadísticas', async () => {
    const store = setupStore();
    await store.dispatch(fetchStats());
    expect(store.getState().stats.status).toBe('succeeded');
  });

  it('fetchUsers y el selector de búsqueda filtran por nombre o libro', async () => {
    const store = setupStore();
    await store.dispatch(fetchUsers());
    expect(selectFilteredUsers(store.getState())).toHaveLength(10);

    store.dispatch(setSearch('camila'));
    expect(selectFilteredUsers(store.getState()).map((u) => u.name)).toEqual(['Camila Rojas']);

    store.dispatch(setSearch('Rayuela'));
    const names = selectFilteredUsers(store.getState()).map((u) => u.name);
    expect(names).toEqual(expect.arrayContaining(['Fernanda Contreras', 'Joaquín Silva']));
  });

  it('fetchUserById guarda el error cuando no existe', async () => {
    const store = setupStore();
    await store.dispatch(fetchUserById(999));
    expect(store.getState().users.selectedStatus).toBe('failed');
    expect(store.getState().users.selectedError).toBe('Usuario no encontrado');
  });

  it('fetchGenres, selectGenre y fetchBooksByGenre actualizan el estado de libros', async () => {
    const store = setupStore();
    await store.dispatch(fetchGenres());
    store.dispatch(selectGenre('poesia'));
    await store.dispatch(fetchBooksByGenre('poesia'));
    const { books } = store.getState();
    expect(books.genres).toHaveLength(6);
    expect(books.selectedGenre).toBe('poesia');
    expect(books.result.genre.name).toBe('Poesía');
  });

  it('fetchBooksByGenre guarda el error de GraphQL', async () => {
    const store = setupStore();
    await store.dispatch(fetchBooksByGenre('cocina'));
    expect(store.getState().books.booksStatus).toBe('failed');
  });
});
