
export default function Header({
  totalEmprestimos,
  temaEscuro,
  aoAlternarTema,
}) {
  return (
    <header className="bg-blue-800 text-white shadow-md">
      <div className="mx-auto flex max-w-5xl flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold">
            Biblioteca Digital
          </h1>

          <span className="text-sm text-blue-100">
            Encontre, empreste e reserve seus livros
          </span>
        </div>

        <div className="flex items-center gap-3">
          <span className="rounded-full bg-yellow-400 px-4 py-1 text-sm font-bold text-blue-900">
            {`Empréstimos (${totalEmprestimos})`}
          </span>

          <button
            type="button"
            onClick={aoAlternarTema}
            className="rounded-lg border border-white px-3 py-2 text-sm font-semibold hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-yellow-300"
          >
            {temaEscuro ? "Tema claro" : "Tema escuro"}
          </button>
        </div>
      </div>
    </header>
  );
}
