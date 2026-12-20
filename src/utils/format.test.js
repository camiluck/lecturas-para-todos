import { formatDate, isOverdue, loanState } from './format';

describe('formatDate', () => {
  it('convierte una fecha ISO a formato dd-mm-aaaa', () => {
    expect(formatDate('2026-12-01')).toBe('01-12-2026');
  });
  it('muestra un guion si no hay fecha', () => {
    expect(formatDate(null)).toBe('—');
  });
});

describe('isOverdue / loanState', () => {
  const today = new Date('2026-12-20T12:00:00Z');
  const active = { status: 'activo', dueDate: '2026-12-25' };
  const late = { status: 'activo', dueDate: '2026-12-10' };
  const returned = { status: 'devuelto', dueDate: '2026-12-10' };

  it('un préstamo activo con fecha futura no está atrasado', () => {
    expect(isOverdue(active, today)).toBe(false);
    expect(loanState(active, today)).toBe('activo');
  });
  it('un préstamo activo con fecha pasada está atrasado', () => {
    expect(isOverdue(late, today)).toBe(true);
    expect(loanState(late, today)).toBe('atrasado');
  });
  it('un préstamo devuelto nunca está atrasado', () => {
    expect(isOverdue(returned, today)).toBe(false);
    expect(loanState(returned, today)).toBe('devuelto');
  });
  it('usa la fecha actual por defecto', () => {
    expect(isOverdue({ status: 'activo', dueDate: '2000-01-01' })).toBe(true);
  });
});
