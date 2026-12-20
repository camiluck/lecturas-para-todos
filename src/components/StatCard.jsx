export default function StatCard({ label, value, accent = 'emerald' }) {
  const colors = {
    emerald: 'border-emerald-600 text-emerald-800',
    amber: 'border-amber-500 text-amber-700',
    sky: 'border-sky-600 text-sky-800',
  };
  return (
    <div className={`rounded-xl border-l-4 bg-white p-5 shadow-sm ${colors[accent]}`}>
      <p className="text-sm text-stone-500">{label}</p>
      <p className="mt-1 text-3xl font-bold">{value}</p>
    </div>
  );
}
