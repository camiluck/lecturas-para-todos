import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { EmptyState, ErrorMessage, Loader } from '../components/Feedback';
import LoanTable from '../components/LoanTable';
import { fetchUsers, selectFilteredUsers, setSearch } from '../store/usersSlice';

export default function UsersPage() {
  const dispatch = useDispatch();
  const { listStatus, listError, search } = useSelector((s) => s.users);
  const users = useSelector(selectFilteredUsers);

  useEffect(() => {
    if (listStatus === 'idle') dispatch(fetchUsers());
  }, [listStatus, dispatch]);

  return (
    <section>
      <h1 className="font-serif text-3xl font-bold text-stone-900">Usuarios y libros prestados</h1>
      <p className="mt-1 text-stone-600">Datos obtenidos desde la API REST (<code>GET /api/users</code>).</p>

      <label className="mt-6 block max-w-md">
        <span className="text-sm font-medium text-stone-700">Buscar por usuario o título</span>
        <input
          type="search"
          value={search}
          onChange={(e) => dispatch(setSearch(e.target.value))}
          placeholder="Ej: Camila o Rayuela"
          className="mt-1 w-full rounded-lg border border-stone-300 bg-white px-3 py-2 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-200"
        />
      </label>

      <div className="mt-6 space-y-6">
        {listStatus === 'loading' && <Loader text="Cargando usuarios..." />}
        {listStatus === 'failed' && <ErrorMessage message={listError} />}
        {listStatus === 'succeeded' && users.length === 0 && (
          <EmptyState>No hay usuarios que coincidan con “{search}”.</EmptyState>
        )}
        {listStatus === 'succeeded' &&
          users.map((user) => (
            <article key={user.id} data-cy="user-card" className="rounded-xl bg-white p-5 shadow-sm ring-1 ring-stone-200">
              <div className="mb-3 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h2 className="text-lg font-bold text-stone-900">{user.name}</h2>
                  <p className="text-sm text-stone-500">{user.email}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="rounded-full bg-amber-100 px-3 py-1 text-sm font-medium text-amber-800">
                    {user.activeLoans} en préstamo
                  </span>
                  <Link to={`/usuarios/${user.id}`} className="text-sm font-semibold text-emerald-700 hover:underline">
                    Ver detalle →
                  </Link>
                </div>
              </div>
              <LoanTable loans={user.loans} />
            </article>
          ))}
      </div>
    </section>
  );
}
