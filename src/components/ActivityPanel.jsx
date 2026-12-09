
import { useEffect, useState } from "react";
import { subscribe } from "../lib/eventBus";
import { Card, CardContent } from "./ui/card";

export default function ActivityPanel() {
  const [atividades, setAtividades] = useState([]);

  useEffect(() => {
    const unsubscribe = subscribe((evento) => {
      setAtividades((anteriores) =>
        [evento, ...anteriores].slice(0, 5)
      );
    });

    return unsubscribe;
  }, []);

  return (
    <Card className="mb-6">
      <CardContent className="p-4">
        <h2 className="mb-3 text-xl font-bold text-blue-900 dark:text-yellow-300">
          Últimas atividades
        </h2>

        {atividades.length === 0 ? (
          <p className="text-sm text-slate-500 dark:text-slate-300">
            Nenhuma atividade registrada.
          </p>
        ) : (
          <ul className="space-y-2">
            {atividades.map((atividade, index) => (
              <li
                key={`${index}-${atividade}`}
                className="rounded-md bg-slate-100 p-2 text-sm dark:bg-slate-700"
              >
                {atividade}
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}
