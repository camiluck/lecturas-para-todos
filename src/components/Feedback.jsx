export function Loader({ text = 'Cargando...' }) {
  return (
    <div role="status" className="flex items-center gap-3 py-10 text-stone-500">
      <span className="h-5 w-5 animate-spin rounded-full border-2 border-emerald-700 border-t-transparent" />
      {text}
    </div>
  );
}

export function ErrorMessage({ message }) {
  return (
    <div role="alert" className="rounded-lg border border-red-200 bg-red-50 p-4 text-red-700">
      <strong>Ocurrió un problema:</strong> {message}
    </div>
  );
}

export function EmptyState({ children }) {
  return <p className="rounded-lg bg-stone-100 p-4 text-center text-stone-500">{children}</p>;
}
