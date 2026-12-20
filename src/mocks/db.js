// Capa de "consultas" del backend mock. Son funciones puras sobre data.js
// que usan tanto los endpoints REST como los resolvers GraphQL.
import { books, genres, loans, users } from './data';

const MAX_BOOKS_PER_GENRE = 10;

const bookSummary = (book) => ({ isbn: book.isbn, title: book.title, author: book.author });

export function findBook(isbn) {
  return books.find((b) => b.isbn === isbn) || null;
}

function loansOfUser(userId) {
  return loans
    .filter((l) => l.userId === userId)
    .map((l) => ({ ...l, book: bookSummary(findBook(l.isbn)) }))
    .sort((a, b) => b.loanDate.localeCompare(a.loanDate));
}

function withLoans(user) {
  const userLoans = loansOfUser(user.id);
  return {
    ...user,
    loans: userLoans,
    activeLoans: userLoans.filter((l) => l.status === 'activo').length,
  };
}

// ---------- REST ----------
export function getUsers() {
  return users.map(withLoans);
}

export function getUserById(id) {
  const user = users.find((u) => u.id === Number(id));
  return user ? withLoans(user) : null;
}

export function getStats() {
  const totalCopies = books.reduce((acc, b) => acc + b.totalCopies, 0);
  const borrowedCopies = loans.filter((l) => l.status === 'activo').length;
  return {
    totalTitles: books.length,
    totalCopies,
    borrowedCopies,
    availableCopies: totalCopies - borrowedCopies,
    totalUsers: users.length,
    totalGenres: genres.length,
  };
}

// ---------- GraphQL ----------
export function getBookWithAvailability(book) {
  const activeLoans = loans.filter((l) => l.isbn === book.isbn && l.status === 'activo');
  const borrowedCopies = activeLoans.length;
  return {
    ...book,
    borrowedCopies,
    availableCopies: Math.max(book.totalCopies - borrowedCopies, 0),
    borrowers: activeLoans.map((l) => {
      const user = users.find((u) => u.id === l.userId);
      return { userId: user.id, name: user.name, loanDate: l.loanDate, dueDate: l.dueDate };
    }),
  };
}

export function getGenres() {
  return genres.map((g) => ({
    ...g,
    totalBooks: books.filter((b) => b.genre === g.id).length,
  }));
}

export function getBooksByGenre(genreId, limit = MAX_BOOKS_PER_GENRE) {
  // Nunca se devuelven más de 10 libros por género (requisito del caso)
  const safeLimit = Math.min(Math.max(Number(limit) || MAX_BOOKS_PER_GENRE, 1), MAX_BOOKS_PER_GENRE);
  const all = books.filter((b) => b.genre === genreId);
  return {
    genre: genres.find((g) => g.id === genreId) || null,
    total: all.length,
    books: all.slice(0, safeLimit).map(getBookWithAvailability),
  };
}

export { MAX_BOOKS_PER_GENRE };
