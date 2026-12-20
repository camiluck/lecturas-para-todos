export default function GenreFilter({ genres, selected, onSelect }) {
  return (
    <div role="group" aria-label="Filtrar por género" className="flex flex-wrap gap-2">
      {genres.map((g) => {
        const active = g.id === selected;
        return (
          <button
            key={g.id}
            type="button"
            aria-pressed={active}
            onClick={() => onSelect(g.id)}
            className={`rounded-full border px-4 py-1.5 text-sm font-medium transition-colors ${
              active
                ? 'border-emerald-700 bg-emerald-700 text-white'
                : 'border-stone-300 bg-white text-stone-700 hover:border-emerald-600'
            }`}
          >
            {g.name} <span className="opacity-70">({g.totalBooks})</span>
          </button>
        );
      })}
    </div>
  );
}
