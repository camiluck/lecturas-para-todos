import { formatDate, loanState } from '../utils/format';
import { EmptyState } from './Feedback';
import StatusBadge from './StatusBadge';

// Tabla de préstamos de un usuario: título, autor, ISBN, fechas y estado
export default function LoanTable({ loans, today }) {
  if (!loans.length) return <EmptyState>Este usuario no tiene préstamos registrados.</EmptyState>;

  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[640px] text-left text-sm">
        <thead className="border-b border-stone-200 text-xs uppercase text-stone-500">
          <tr>
            <th className="py-2 pr-3">Título</th>
            <th className="py-2 pr-3">Autor</th>
            <th className="py-2 pr-3">ISBN</th>
            <th className="py-2 pr-3">Préstamo</th>
            <th className="py-2 pr-3">Devolución</th>
            <th className="py-2">Estado</th>
          </tr>
        </thead>
        <tbody>
          {loans.map((loan) => (
            <tr key={loan.id} className="border-b border-stone-100 last:border-0">
              <td className="py-2 pr-3 font-medium text-stone-800">{loan.book.title}</td>
              <td className="py-2 pr-3 text-stone-600">{loan.book.author}</td>
              <td className="py-2 pr-3 font-mono text-xs text-stone-500">{loan.book.isbn}</td>
              <td className="py-2 pr-3">{formatDate(loan.loanDate)}</td>
              <td className="py-2 pr-3">{formatDate(loan.dueDate)}</td>
              <td className="py-2">
                <StatusBadge state={loanState(loan, today)} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
