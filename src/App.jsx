import { useState } from "react";
import Header from "./components/Header";
import FilterBar from "./components/FilterBar";
import BookGrid from "./components/BookGrid";
import Footer from "./components/Footer";
import { books, genres } from "./data/books";
import LoanPanel from "./components/LoanPanel";

export default function App() {
  const [generoAtivo, setGeneroAtivo] = useState("Todos");
  const [emprestimos, setEmprestimos] = useState([]);

  // Lista derivada do estado, sem guardar uma segunda lista
  const livrosFiltrados =
    generoAtivo === "Todos"
      ? books
      : books.filter((book) => book.genre === generoAtivo);

  function emprestar(book) {
    if (!book.available) return;

    setEmprestimos((anteriores) => {
      if (anteriores.some((item) => item.id === book.id)) {
        return anteriores;
      }

      return [...anteriores, book];
    });
  }

  function devolver(id) {
    setEmprestimos((anteriores) =>
      anteriores.filter((item) => item.id !== id)
    );
  }
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-900 dark:text-slate-100">
      <Header totalEmprestimos={emprestimos.length} />
      <main className="mx-auto max-w-5xl px-4 py-6">
        <h2 className="mb-4 text-2xl font-bold text-blue-800 dark:text-yellow-300">
          Catálogo de livros
        </h2>
        <FilterBar
          genres={genres}
          generoAtivo={generoAtivo}
          aoMudarGenero={setGeneroAtivo}
        />
        <div className="mb-6">
          <LoanPanel
            emprestimos={emprestimos}
            aoDevolver={devolver}
          />
        </div>

        <BookGrid books={livrosFiltrados}
        emprestimos={emprestimos}
        aoEmprestar={emprestar} />
      </main>
      <Footer />
    </div>
  );
}