
import { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { emit } from "../lib/eventBus";

export default function BookCard({
  book,
  emprestado,
  aoEmprestar,
}) {
  const [consultando, setConsultando] = useState(false);
  const [resultado, setResultado] = useState("");

  function consultarDisponibilidade() {
    setConsultando(true);
    setResultado("");

    const consulta = new Promise((resolve) => {
      setTimeout(() => {
        resolve(book.available);
      }, 1500);
    });

    consulta.then((disponivel) => {
      setConsultando(false);

      if (disponivel) {
        setResultado("Livro disponível para empréstimo.");
      } else {
        setResultado("Livro indisponível no momento.");
      }

      emit(`Consulta realizada: ${book.title}`);
    });
  }

  return (
    <Card className="h-full transition hover:shadow-lg">
      <CardContent className="flex h-full flex-col gap-3 p-4">
        <div>
          <h3 className="text-lg font-bold text-blue-900 dark:text-yellow-300">
            {book.title}
          </h3>

          <p className="text-sm text-slate-600 dark:text-slate-300">
            Autor: {book.author}
          </p>

          <p className="text-sm text-slate-600 dark:text-slate-300">
            Gênero: {book.genre}
          </p>

          <p className="text-sm text-slate-600 dark:text-slate-300">
            Páginas: {book.pages}
          </p>
        </div>

        <p className="text-sm font-semibold">
          {book.available ? "Disponível" : "Indisponível"}
        </p>

        <Button
          type="button"
          onClick={consultarDisponibilidade}
          disabled={consultando}
          variant="outline"
        >
          {consultando ? "Consultando..." : "Consultar disponibilidade"}
        </Button>

        {resultado && (
          <p className="text-sm font-medium" role="status">
            {resultado}
          </p>
        )}

        <Button
          type="button"
          onClick={() => aoEmprestar(book)}
          disabled={!book.available || emprestado}
          className="mt-auto"
        >
          {emprestado
            ? "Livro emprestado"
            : book.available
              ? "Emprestar livro"
              : "Indisponível"}
        </Button>
      </CardContent>
    </Card>
  );
}
