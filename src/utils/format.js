// Convierte "2026-12-01" en "01-12-2026" (formato chileno)
export function formatDate(iso) {
  if (!iso) return '—';
  const [y, m, d] = iso.split('-');
  return `${d}-${m}-${y}`;
}

// Un préstamo está atrasado si sigue activo y su fecha de devolución ya pasó
export function isOverdue(loan, today = new Date()) {
  if (loan.status !== 'activo') return false;
  const todayIso = today.toISOString().slice(0, 10);
  return loan.dueDate < todayIso;
}

export function loanState(loan, today) {
  if (loan.status === 'devuelto') return 'devuelto';
  return isOverdue(loan, today) ? 'atrasado' : 'activo';
}
