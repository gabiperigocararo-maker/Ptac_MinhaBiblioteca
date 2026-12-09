
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";

const coverColors = {
  "Fantasia e Aventura": "bg-green-600",
  "Romance e dia a dia": "bg-rose-500",
  "Histórias reais": "bg-amber-500",
  "Clássicos": "bg-blue-500",
  "Sobrenatural e sombrio": "bg-purple-500",
};

export default function BookCard({ book, emprestado, aoEmprestar }) {
  const {
    title,
    author,
    genre,
    pages,
    available,
    summary,
  } = book;

  const coverColor = coverColors[genre] ?? "bg-slate-500";

  return (
    <Card className="group transition-shadow hover:shadow-xl">
      <CardContent className="flex flex-col items-center gap-3">
        {/* Capa placeholder */}
        <div
          className={`flex h-40 w-20 items-center justify-center rounded-md text-5xl font-bold text-white shadow-md transition-transform group-hover:scale-105 ${coverColor}`}
        >
          {title.charAt(0)}
        </div>

        <div className="text-center">
          <h3 className="font-semibold">{title}</h3>

          <p className="text-sm text-slate-500 dark:text-slate-400">
            Autor: {author}
          </p>

          <p className="text-xs text-slate-500 dark:text-slate-400">
            Gênero: {genre}
          </p>

          <p className="text-xs text-slate-500 dark:text-slate-400">
            Páginas: {pages}
          </p>

          <p className="mt-2 line-clamp-3 text-xs text-slate-600 dark:text-slate-300">
            {summary}
          </p>

          <p
            className={`mt-2 text-xs font-semibold ${
              available
                ? "text-green-700 dark:text-green-400"
                : "text-red-600 dark:text-red-400"
            }`}
          >
            {available ? "Disponível" : "Indisponível"}
          </p>
        </div>
      </CardContent>

      <CardFooter className="justify-center">
        
<Button
  disabled={!available || emprestado}
  onClick={() => aoEmprestar(book)}
>
  {emprestado ? "Emprestado" : "Emprestar"}
</Button>
      </CardFooter>
    </Card>
  );
}
