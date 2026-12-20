import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { ErrorMessage, Loader } from '../components/Feedback';
import StatCard from '../components/StatCard';
import { fetchStats } from '../store/statsSlice';

export default function HomePage() {
  const dispatch = useDispatch();
  const { data, status, error } = useSelector((s) => s.stats);

  useEffect(() => {
    if (status === 'idle') dispatch(fetchStats());
  }, [status, dispatch]);

  return (
    <section>
      <div className="rounded-2xl bg-gradient-to-r from-emerald-700 to-emerald-900 p-8 text-white shadow">
        <h1 className="font-serif text-3xl font-bold sm:text-4xl">Bienvenido a Lecturas para Todos</h1>
        <p className="mt-2 max-w-2xl text-emerald-100">
          Consulta los préstamos de cada usuario y la disponibilidad de copias por género literario.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link to="/usuarios" className="rounded-full bg-amber-400 px-5 py-2 font-semibold text-emerald-950 hover:bg-amber-300">
            Ver usuarios y préstamos
          </Link>
          <Link to="/libros" className="rounded-full border border-white px-5 py-2 font-semibold hover:bg-white/10">
            Explorar libros por género
          </Link>
        </div>
      </div>

      <h2 className="mt-10 text-xl font-bold text-stone-800">Resumen de la colección</h2>
      <div className="mt-4">
        {status === 'loading' && <Loader text="Cargando resumen..." />}
        {status === 'failed' && <ErrorMessage message={error} />}
        {status === 'succeeded' && data && (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <StatCard label="Títulos en la colección" value={data.totalTitles} />
            <StatCard label="Copias totales" value={data.totalCopies} />
            <StatCard label="Géneros literarios" value={data.totalGenres} accent="sky" />
            <StatCard label="Copias prestadas" value={data.borrowedCopies} accent="amber" />
            <StatCard label="Copias disponibles" value={data.availableCopies} />
            <StatCard label="Usuarios registrados" value={data.totalUsers} accent="sky" />
          </div>
        )}
      </div>
    </section>
  );
}
