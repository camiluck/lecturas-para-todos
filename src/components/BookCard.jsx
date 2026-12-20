import { Link } from 'react-router-dom';
import { formatDate } from '../utils/format';

// Tarjeta de libro: detalles, copias prestadas/disponibles y quiénes lo tienen
export default function BookCard({ book }) {
  const pct = book.totalCopies ? Math.round((book.borrowedCopies / book.totalCopies) * 100) : 0;

  return (
    <article data-cy="book-card" className="flex flex-col rounded-xl bg-white p-5 shadow-sm ring-1 ring-stone-200">
      <h3 className="font-serif text-lg font-bold text-stone-900">{book.title}</h3>
      <p className="text-sm text-stone-600">{book.author}</p>
      <p className="mt-1 font-mono text-xs text-stone-400">ISBN {book.isbn}</p>

      <div className="mt-4">
        <div className="flex justify-between text-sm">
          <span className="text-amber-700">
            Prestadas: <strong>{book.borrowedCopies}</strong>
          </span>
          <span className="text-emerald-700">
            Disponibles: <strong>{book.availableCopies}</strong>
          </span>
        </div>
        <div
          className="mt-1 h-2 overflow-hidden rounded-full bg-emerald-100"
          role="progressbar"
          aria-label={`Copias prestadas de ${book.title}`}
          aria-valuenow={book.borrowedCopies}
          aria-valuemin={0}
          aria-valuemax={book.totalCopies}
        >
          <div className="h-full bg-amber-400" style={{ width: `${pct}%` }} />
        </div>
        <p className="mt-1 text-xs text-stone-400">{book.totalCopies} copias en total</p>
      </div>

      <div className="mt-4 border-t border-stone-100 pt-3">
        <p className="text-xs font-semibold uppercase text-stone-500">Prestado actualmente a</p>
        {book.borrowers.length === 0 ? (
          <p className="mt-1 text-sm text-stone-400">Nadie: todas las copias están disponibles.</p>
        ) : (
          <ul className="mt-1 space-y-1">
            {book.borrowers.map((b) => (
              <li key={`${b.userId}-${b.loanDate}`} className="text-sm">
                <Link to={`/usuarios/${b.userId}`} className="font-medium text-emerald-700 hover:underline">
                  {b.name}
                </Link>
                <span className="text-stone-500">
                  {' '}· {formatDate(b.loanDate)} → {formatDate(b.dueDate)}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  );
}
