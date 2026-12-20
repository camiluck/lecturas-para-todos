import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <section className="py-16 text-center">
      <p className="text-6xl">📕</p>
      <h1 className="mt-4 font-serif text-3xl font-bold text-stone-900">Página no encontrada</h1>
      <p className="mt-2 text-stone-600">La página que buscas no existe en nuestra biblioteca.</p>
      <Link to="/" className="mt-6 inline-block rounded-full bg-emerald-700 px-5 py-2 font-semibold text-white">
        Volver al inicio
      </Link>
    </section>
  );
}
