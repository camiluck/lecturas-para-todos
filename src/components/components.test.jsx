import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import BookCard from './BookCard';
import { EmptyState, ErrorMessage, Loader } from './Feedback';
import GenreFilter from './GenreFilter';
import LoanTable from './LoanTable';
import StatCard from './StatCard';
import StatusBadge from './StatusBadge';

const today = new Date('2026-12-20T12:00:00Z');

describe('Feedback', () => {
  it('muestra loader, error y estado vacío', () => {
    render(
      <>
        <Loader />
        <ErrorMessage message="Sin conexión" />
        <EmptyState>Nada por aquí</EmptyState>
      </>,
    );
    expect(screen.getByRole('status')).toHaveTextContent('Cargando...');
    expect(screen.getByRole('alert')).toHaveTextContent('Sin conexión');
    expect(screen.getByText('Nada por aquí')).toBeInTheDocument();
  });
});

describe('StatCard y StatusBadge', () => {
  it('muestra la etiqueta y el valor', () => {
    render(<StatCard label="Copias" value={42} accent="amber" />);
    expect(screen.getByText('Copias')).toBeInTheDocument();
    expect(screen.getByText('42')).toBeInTheDocument();
  });

  it.each([
    ['activo', 'Prestado'],
    ['atrasado', 'Atrasado'],
    ['devuelto', 'Devuelto'],
  ])('StatusBadge "%s" muestra "%s"', (state, label) => {
    render(<StatusBadge state={state} />);
    expect(screen.getByText(label)).toBeInTheDocument();
  });
});

describe('LoanTable', () => {
  const loans = [
    {
      id: 1,
      loanDate: '2026-12-01',
      dueDate: '2026-12-10',
      status: 'activo',
      book: { title: 'Rayuela', author: 'Julio Cortázar', isbn: '978-1' },
    },
    {
      id: 2,
      loanDate: '2026-12-15',
      dueDate: '2026-12-29',
      status: 'activo',
      book: { title: 'Altazor', author: 'Vicente Huidobro', isbn: '978-2' },
    },
  ];

  it('muestra título, autor, ISBN, fechas y estado de cada préstamo', () => {
    render(<LoanTable loans={loans} today={today} />);
    expect(screen.getByText('Rayuela')).toBeInTheDocument();
    expect(screen.getByText('Julio Cortázar')).toBeInTheDocument();
    expect(screen.getByText('978-1')).toBeInTheDocument();
    expect(screen.getByText('01-12-2026')).toBeInTheDocument();
    expect(screen.getByText('Atrasado')).toBeInTheDocument();
    expect(screen.getByText('Prestado')).toBeInTheDocument();
  });

  it('muestra un mensaje si no hay préstamos', () => {
    render(<LoanTable loans={[]} />);
    expect(screen.getByText(/no tiene préstamos/i)).toBeInTheDocument();
  });
});

describe('GenreFilter', () => {
  it('marca el género seleccionado y avisa al hacer clic', async () => {
    const onSelect = jest.fn();
    const genres = [
      { id: 'novela', name: 'Novela', totalBooks: 12 },
      { id: 'poesia', name: 'Poesía', totalBooks: 4 },
    ];
    render(<GenreFilter genres={genres} selected="novela" onSelect={onSelect} />);
    expect(screen.getByRole('button', { name: /Novela/ })).toHaveAttribute('aria-pressed', 'true');
    await userEvent.click(screen.getByRole('button', { name: /Poesía/ }));
    expect(onSelect).toHaveBeenCalledWith('poesia');
  });
});

describe('BookCard', () => {
  const base = { isbn: '978-9', title: 'Pedro Páramo', author: 'Juan Rulfo', totalCopies: 3 };

  it('muestra copias prestadas/disponibles y los usuarios que lo tienen', () => {
    const book = {
      ...base,
      borrowedCopies: 1,
      availableCopies: 2,
      borrowers: [{ userId: 4, name: 'Benjamín Soto', loanDate: '2026-12-09', dueDate: '2026-12-23' }],
    };
    render(
      <MemoryRouter>
        <BookCard book={book} />
      </MemoryRouter>,
    );
    expect(screen.getByText('Pedro Páramo')).toBeInTheDocument();
    expect(screen.getByText(/ISBN 978-9/)).toBeInTheDocument();
    expect(screen.getByText('Prestadas:')).toHaveTextContent('Prestadas: 1');
    expect(screen.getByText('Disponibles:')).toHaveTextContent('Disponibles: 2');
    expect(screen.getByRole('link', { name: 'Benjamín Soto' })).toHaveAttribute('href', '/usuarios/4');
  });

  it('indica cuando nadie tiene el libro', () => {
    const book = { ...base, totalCopies: 0, borrowedCopies: 0, availableCopies: 0, borrowers: [] };
    render(
      <MemoryRouter>
        <BookCard book={book} />
      </MemoryRouter>,
    );
    expect(screen.getByText(/Nadie/)).toBeInTheDocument();
  });
});
