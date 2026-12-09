
export default function Header ({ totalEmprestimos = 0}) {
    return (
        <header className="bg-blue-800 text-white shadow-md">
            <div className="mx-auto flex max-w-5x1 itens-center justify-between gap px-4 py-4">
                <div>
                    <h1 className="text-xl font-bold sm:text-2x1">Biblioteca Digital</h1>
                    <span className="hidden text-sm text-blue-100 sm:inline">
                    Encontre, empreste e reserve seus livros
                    </span>
                </div>
                <span className="rouded-full bg-yellow-400 px-4 py-1 text-sm font-bold text-blue-900">
                {`Empréstimos (${totalEmprestimos})`}
                </span>
            </div>
        </header>
    );
}