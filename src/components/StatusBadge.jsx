const styles = {
  activo: 'bg-emerald-100 text-emerald-800',
  atrasado: 'bg-red-100 text-red-700',
  devuelto: 'bg-stone-200 text-stone-600',
};
const labels = { activo: 'Prestado', atrasado: 'Atrasado', devuelto: 'Devuelto' };

export default function StatusBadge({ state }) {
  return (
    <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${styles[state]}`}>
      {labels[state]}
    </span>
  );
}
