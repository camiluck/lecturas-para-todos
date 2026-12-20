import { books, buildIsbn, loans } from './data';
import { getBooksByGenre, getGenres, getStats, getUserById, getUsers } from './db';

describe('datos mock', () => {
  it('genera ISBN-13 con dígito verificador válido', () => {
    const digits = buildIsbn(1).replace(/-/g, '');
    const sum = digits.split('').reduce((a, d, i) => a + Number(d) * (i % 2 ? 3 : 1), 0);
    expect(digits).toHaveLength(13);
    expect(sum % 10).toBe(0);
  });
  it('todos los ISBN son únicos', () => {
    expect(new Set(books.map((b) => b.isbn)).size).toBe(books.length);
  });
});

describe('consultas del backend mock', () => {
  it('getUsers devuelve cada usuario con sus préstamos y detalle del libro', () => {
    const users = getUsers();
    const camila = users.find((u) => u.name === 'Camila Rojas');
    expect(camila.loans[0].book).toEqual(
      expect.objectContaining({ title: expect.any(String), author: expect.any(String), isbn: expect.any(String) }),
    );
    expect(camila.activeLoans).toBe(2);
  });

  it('getUserById devuelve null si no existe', () => {
    expect(getUserById(999)).toBeNull();
    expect(getUserById('2').name).toBe('Matías González');
  });

  it('getStats calcula copias prestadas y disponibles', () => {
    const stats = getStats();
    const active = loans.filter((l) => l.status === 'activo').length;
    expect(stats.borrowedCopies).toBe(active);
    expect(stats.availableCopies).toBe(stats.totalCopies - active);
  });

  it('getGenres incluye el total de libros por género', () => {
    expect(getGenres().find((g) => g.id === 'novela').totalBooks).toBe(12);
  });

  it('getBooksByGenre devuelve como máximo 10 libros', () => {
    const result = getBooksByGenre('novela', 50);
    expect(result.total).toBe(12);
    expect(result.books).toHaveLength(10);
  });

  it('getBooksByGenre calcula prestadas, disponibles y quién tiene el libro', () => {
    const cien = getBooksByGenre('novela').books.find((b) => b.title === 'Cien años de soledad');
    expect(cien.borrowedCopies).toBe(3);
    expect(cien.availableCopies).toBe(cien.totalCopies - 3);
    expect(cien.borrowers.map((b) => b.name)).toContain('Valentina Muñoz');
  });

  it('getBooksByGenre usa 10 por defecto y respeta un límite menor', () => {
    expect(getBooksByGenre('novela', undefined).books).toHaveLength(10);
    expect(getBooksByGenre('novela', 3).books).toHaveLength(3);
  });

  it('getBooksByGenre con un género inexistente no devuelve género', () => {
    expect(getBooksByGenre('cocina').genre).toBeNull();
  });
});
