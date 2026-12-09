import { useState } from "react";
import Header from "./components/Header";
import FilterBar from "./components/FilterBar";
import BookGrid from "./components/BookGrid";
import Footer from "./components/Footer";
import { books, genres } from "./data/books";

export default function App() {
  // Único estado do filtro: o gênero ativo (RF3)
  const [generoAtivo, setGeneroAtivo] = useState("Todos");

  // Lista derivada do estado, sem guardar uma segunda lista
  const livrosFiltrados =
    generoAtivo === "Todos"
      ? books
      : books.filter((book) => book.genre === generoAtivo);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-900 dark:text-slate-100">
      <Header />
      <main className="mx-auto max-w-5xl px-4 py-6">
        <h2 className="mb-4 text-2xl font-bold text-blue-800 dark:text-yellow-300">
          Catálogo de livros
        </h2>
        <FilterBar
          genres={genres}
          generoAtivo={generoAtivo}
          aoMudarGenero={setGeneroAtivo}
        />
        <BookGrid books={livrosFiltrados} />
      </main>
      <Footer />
    </div>
  );
}