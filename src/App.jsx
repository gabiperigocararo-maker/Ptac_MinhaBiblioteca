
import { useState } from "react";

import Header from "./components/Header";
import FilterBar from "./components/FilterBar";
import BookGrid from "./components/BookGrid";
import Footer from "./components/Footer";
import LoanPanel from "./components/LoanPanel";
import ReservationForm from "./components/ReservationForm";

import { books, genres } from "./data/books";

export default function App() {
  const [generoAtivo, setGeneroAtivo] = useState("Todos");
  const [emprestimos, setEmprestimos] = useState([]);
  const [reservas, setReservas] = useState([]);
  const [temaEscuro, setTemaEscuro] = useState(false);

  // Lista de livros filtrada pelo gênero escolhido
  const livrosFiltrados =
    generoAtivo === "Todos"
      ? books
      : books.filter((book) => book.genre === generoAtivo);

  // Realiza o empréstimo de um livro
  function emprestar(book) {
    if (!book.available) return;

    setEmprestimos((anteriores) => {
      if (anteriores.some((item) => item.id === book.id)) {
        return anteriores;
      }

      return [...anteriores, book];
    });
  }

  // Devolve um livro emprestado
  function devolver(id) {
    setEmprestimos((anteriores) =>
      anteriores.filter((item) => item.id !== id)
    );
  }

  // Registra uma reserva
  function reservar(email) {
    setReservas((anteriores) => [...anteriores, email]);
  }

  // Alterna entre tema claro e escuro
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
          aoMudarGenero={setGeneroAtivo}
        />

        <div className="mb-6">
          <LoanPanel
            emprestimos={emprestimos}
            aoDevolver={devolver}
          />
        </div>

        <ReservationForm aoReservar={reservar} />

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
