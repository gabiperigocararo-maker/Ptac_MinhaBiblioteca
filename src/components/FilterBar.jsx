export default function FilterBar({ genres, generoAtivo, aoMudarGenero }) {
    return (
        <div className="mb-6 flex flex-wrap gap-2">
            {genres.map((genre) => {
                const ativo = genre === generoAtivo;
                return (
                    <button
                        key={genre}
                        type="button"
                        aria-pressed={ativo}
                        onClick={() => aoMudarGenero(genre)}
                        className={`rounded-full border px-4 py-1 text-sm font-semibold transition-colors hover:bg-blue-700 hover:text-white focus:outline-none focus:ring-2 focus:ring-yellow-400 ${
              ativo
                ? "border-blue-800 bg-blue-800 text-white"
                : "border-blue-800 bg-white text-blue-800 dark:bg-slate-800 dark:text-yellow-300"
            }`}
            >
                {genre}
            </button>
                );
            })}
        </div>
    );
}

