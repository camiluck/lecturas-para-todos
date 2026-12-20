import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useParams } from 'react-router-dom';
import { ErrorMessage, Loader } from '../components/Feedback';
import LoanTable from '../components/LoanTable';
import { fetchUserById } from '../store/usersSlice';
import { formatDate } from '../utils/format';

export default function UserDetailPage() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { selected: user, selectedStatus, selectedError } = useSelector((s) => s.users);

  useEffect(() => {
    dispatch(fetchUserById(id));
  }, [id, dispatch]);

  return (
    <section>
      <Link to="/usuarios" className="text-sm font-semibold text-emerald-700 hover:underline">
        ← Volver a usuarios
      </Link>

      <div className="mt-4">
        {selectedStatus === 'loading' && <Loader text="Cargando usuario..." />}
        {selectedStatus === 'failed' && <ErrorMessage message={selectedError} />}
        {selectedStatus === 'succeeded' && user && (
          <>
            <div className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-stone-200">
              <h1 className="font-serif text-3xl font-bold text-stone-900">{user.name}</h1>
              <dl className="mt-4 grid gap-4 text-sm sm:grid-cols-3">
                <div>
                  <dt className="text-stone-500">Correo</dt>
                  <dd className="font-medium">{user.email}</dd>
                </div>
                <div>
                  <dt className="text-stone-500">Socio desde</dt>
                  <dd className="font-medium">{formatDate(user.memberSince)}</dd>
                </div>
                <div>
                  <dt className="text-stone-500">Préstamos activos / totales</dt>
                  <dd className="font-medium">
                    {user.activeLoans} / {user.loans.length}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-6 rounded-xl bg-white p-6 shadow-sm ring-1 ring-stone-200">
              <h2 className="mb-3 text-lg font-bold text-stone-800">Historial de préstamos</h2>
              <LoanTable loans={user.loans} />
            </div>
          </>
        )}
      </div>
    </section>
  );
}
