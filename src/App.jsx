
import { useState } from "react";

import Header from "./components/Header";
import FilterBar from "./components/FilterBar";
import BookGrid from "./components/BookGrid";
import Footer from "./components/Footer";
import LoanPanel from "./components/LoanPanel";
import ReservationForm from "./components/ReservationForm";
import ActivityPanel from "./components/ActivityPanel";

import { books, genres } from "./data/books";
import { emit } from "./lib/eventBus";

export default function App() {
  const [generoAtivo, setGeneroAtivo] = useState("Todos");
  const [emprestimos, setEmprestimos] = useState([]);
  const [reservas, setReservas] = useState([]);
  const [temaEscuro, setTemaEscuro] = useState(false);

  const livrosFiltrados =
    generoAtivo === "Todos"
      ? books
      : books.filter((book) => book.genre === generoAtivo);

  function emprestar(book) {
    if (!book.available) return;

    if (emprestimos.some((item) => item.id === book.id)) {
      return;
    }

    setEmprestimos((anteriores) => [...anteriores, book]);
    emit(`Empréstimo realizado: ${book.title}`);
  }

  function devolver(id) {
    const livro = emprestimos.find((item) => item.id === id);

    if (!livro) return;

    setEmprestimos((anteriores) =>
      anteriores.filter((item) => item.id !== id)
    );

    emit(`Livro devolvido: ${livro.title}`);
  }

  function reservar(email) {
    setReservas((anteriores) => [...anteriores, email]);
    emit(`Reserva realizada: ${email}`);
  }

  function mudarGenero(genero) {
    setGeneroAtivo(genero);
    emit(`Filtro selecionado: ${genero}`);
  }

  function alternarTema() {
    setTemaEscuro((atual) => !atual);
  }

  return (
    <div
      className={`min-h-screen ${
        temaEscuro
          ? "dark bg-slate-900 text-slate-100"
          : "bg-slate-50 text-slate-900"
      }`}
    >
      <Header
        totalEmprestimos={emprestimos.length}
        temaEscuro={temaEscuro}
        aoAlternarTema={alternarTema}
      />

      <main className="mx-auto max-w-5xl px-4 py-6">
        <h2 className="mb-4 text-2xl font-bold text-blue-800 dark:text-yellow-300">
          Catálogo de livros
        </h2>

        <FilterBar
          genres={genres}
          generoAtivo={generoAtivo}
          aoMudarGenero={mudarGenero}
        />

        <div className="mb-6">
          <LoanPanel
            emprestimos={emprestimos}
            aoDevolver={devolver}
          />
        </div>

        <ReservationForm aoReservar={reservar} />

        <ActivityPanel />

        <BookGrid
          books={livrosFiltrados}
          emprestimos={emprestimos}
          aoEmprestar={emprestar}
        />
      </main>

      <Footer />
    </div>
  );
}
