import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { graphql, http, HttpResponse } from 'msw';
import { renderApp } from '../__tests__/test-utils';
import { server } from '../mocks/server';

describe('Navegación (React Router)', () => {
  it('entra directo al inicio sin login y navega por el menú', async () => {
    renderApp('/');
    expect(await screen.findByText('Bienvenido a Lecturas para Todos')).toBeInTheDocument();

    const nav = screen.getByRole('navigation', { name: 'Navegación principal' });
    await userEvent.click(within(nav).getByRole('link', { name: 'Usuarios y préstamos' }));
    expect(await screen.findByRole('heading', { name: 'Usuarios y libros prestados' })).toBeInTheDocument();

    await userEvent.click(within(nav).getByRole('link', { name: 'Libros por género' }));
    expect(await screen.findByRole('heading', { name: 'Libros por género' })).toBeInTheDocument();
  });

  it('muestra la página 404 en rutas inexistentes', () => {
    renderApp('/no-existe');
    expect(screen.getByText('Página no encontrada')).toBeInTheDocument();
  });
});

describe('HomePage', () => {
  it('muestra el resumen obtenido por REST', async () => {
    renderApp('/');
    expect(await screen.findByText('Copias totales')).toBeInTheDocument();
    expect(screen.getByText('Usuarios registrados').nextSibling).toHaveTextContent('10');
  });

  it('muestra un error si la API falla', async () => {
    server.use(http.get('*/api/stats', () => HttpResponse.json({ message: 'API caída' }, { status: 500 })));
    renderApp('/');
    expect(await screen.findByRole('alert')).toHaveTextContent('API caída');
  });
});

describe('UsersPage', () => {
  it('lista usuarios con sus libros prestados', async () => {
    renderApp('/usuarios');
    expect(await screen.findByText('Camila Rojas')).toBeInTheDocument();
    expect(screen.getAllByText('La casa de los espíritus').length).toBeGreaterThan(0);
    expect(screen.getByText(/no tiene préstamos/i)).toBeInTheDocument(); // Vicente Fuentes
  });

  it('filtra por nombre y muestra mensaje si no hay coincidencias', async () => {
    renderApp('/usuarios');
    await screen.findByText('Camila Rojas');
    const input = screen.getByRole('searchbox', { name: /buscar/i });

    await userEvent.type(input, 'Tomás');
    expect(screen.getByText('Tomás Sepúlveda')).toBeInTheDocument();
    expect(screen.queryByText('Camila Rojas')).not.toBeInTheDocument();

    await userEvent.clear(input);
    await userEvent.type(input, 'zzz');
    expect(screen.getByText(/No hay usuarios que coincidan/)).toBeInTheDocument();
  });

  it('muestra un error si la API falla', async () => {
    server.use(http.get('*/api/users', () => new HttpResponse(null, { status: 500 })));
    renderApp('/usuarios');
    expect(await screen.findByRole('alert')).toHaveTextContent('Error 500');
  });
});

describe('UserDetailPage', () => {
  it('muestra el detalle y el historial del usuario', async () => {
    renderApp('/usuarios/2');
    expect(await screen.findByRole('heading', { name: 'Matías González' })).toBeInTheDocument();
    expect(screen.getByText('Historial de préstamos')).toBeInTheDocument();
    expect(screen.getByText('El Hobbit')).toBeInTheDocument();
    expect(screen.getByText('3 / 3')).toBeInTheDocument();
  });

  it('muestra error si el usuario no existe', async () => {
    renderApp('/usuarios/999');
    expect(await screen.findByRole('alert')).toHaveTextContent('Usuario no encontrado');
  });
});

describe('BooksPage', () => {
  it('muestra 10 de 12 novelas por defecto, con copias y usuarios', async () => {
    renderApp('/libros');
    expect(await screen.findByText('Mostrando 10 de 12 libros de Novela')).toBeInTheDocument();
    expect(screen.getAllByRole('article')).toHaveLength(10);
    expect(screen.getByText('Cien años de soledad')).toBeInTheDocument();
    expect(screen.queryByText('Los detectives salvajes')).not.toBeInTheDocument();
  });

  it('filtra por género al hacer clic', async () => {
    renderApp('/libros');
    await screen.findByText(/Mostrando 10 de 12/);
    await userEvent.click(screen.getByRole('button', { name: /Poesía/ }));
    expect(await screen.findByText('Mostrando 4 de 4 libros de Poesía')).toBeInTheDocument();
    expect(screen.getByText('Altazor')).toBeInTheDocument();
  });

  it('lee el género desde la URL', async () => {
    renderApp('/libros?genero=fantasia');
    expect(await screen.findByText('Mostrando 5 de 5 libros de Fantasía')).toBeInTheDocument();
  });

  it('muestra error si el género no existe', async () => {
    renderApp('/libros?genero=cocina');
    expect(await screen.findByText(/Género "cocina" no existe/)).toBeInTheDocument();
  });

  it('muestra un mensaje si un género no tiene libros', async () => {
    server.use(
      graphql.query('BooksByGenre', () =>
        HttpResponse.json({ data: { booksByGenre: { total: 0, genre: { id: 'x', name: 'Vacío' }, books: [] } } }),
      ),
    );
    renderApp('/libros?genero=x');
    expect(await screen.findByText('No hay libros en este género.')).toBeInTheDocument();
  });

  it('muestra error si no se pueden cargar los géneros', async () => {
    server.use(graphql.query('Genres', () => HttpResponse.json({ errors: [{ message: 'Sin géneros' }] })));
    renderApp('/libros');
    expect(await screen.findByText(/Sin géneros/)).toBeInTheDocument();
  });
});
