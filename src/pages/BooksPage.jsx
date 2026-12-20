import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useSearchParams } from 'react-router-dom';
import BookCard from '../components/BookCard';
import { EmptyState, ErrorMessage, Loader } from '../components/Feedback';
import GenreFilter from '../components/GenreFilter';
import { fetchBooksByGenre, fetchGenres, selectGenre } from '../store/booksSlice';

export default function BooksPage() {
  const dispatch = useDispatch();
  const [params, setParams] = useSearchParams();
  const { genres, genresStatus, genresError, result, booksStatus, booksError } = useSelector((s) => s.books);

  // El género elegido vive en la URL (?genero=...) para poder compartir el enlace
  const genreFromUrl = params.get('genero');
  const activeGenre = genreFromUrl || genres[0]?.id || null;

  useEffect(() => {
    if (genresStatus === 'idle') dispatch(fetchGenres());
  }, [genresStatus, dispatch]);

  useEffect(() => {
    if (!activeGenre) return;
    dispatch(selectGenre(activeGenre));
    dispatch(fetchBooksByGenre(activeGenre));
  }, [activeGenre, dispatch]);

  return (
    <section>
      <h1 className="font-serif text-3xl font-bold text-stone-900">Libros por género</h1>
      <p className="mt-1 text-stone-600">
        Datos obtenidos con GraphQL (<code>query BooksByGenre</code>). Se muestran hasta 10 libros por género.
      </p>

      <div className="mt-6">
        {genresStatus === 'loading' && <Loader text="Cargando géneros..." />}
        {genresStatus === 'failed' && <ErrorMessage message={genresError} />}
        {genresStatus === 'succeeded' && (
          <GenreFilter genres={genres} selected={activeGenre} onSelect={(id) => setParams({ genero: id })} />
        )}
      </div>

      <div className="mt-6">
        {booksStatus === 'loading' && <Loader text="Cargando libros..." />}
        {booksStatus === 'failed' && <ErrorMessage message={booksError} />}
        {booksStatus === 'succeeded' && result && (
          <>
            <p className="mb-4 text-sm text-stone-500" data-cy="books-count">
              Mostrando {result.books.length} de {result.total} libros de {result.genre.name}
            </p>
            {result.books.length === 0 ? (
              <EmptyState>No hay libros en este género.</EmptyState>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {result.books.map((book) => (
                  <BookCard key={book.isbn} book={book} />
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
