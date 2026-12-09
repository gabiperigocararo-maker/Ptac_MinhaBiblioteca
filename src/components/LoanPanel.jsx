import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function LoanPanel({ emprestimos, aoDevolver}) {
    return (
        <Card>
            <CardContent>
                <h2 className="mb-4 text-lg font-bold text-blue-800 dark:text-yellow-300">
                    Meus Empréstimos
                    </h2>

                    {emprestimos.length ===0 ? (
                        <p className="text-sm text-slate-500 dark:text-slate-400">
                            Nenhum livro emprestado
                            </p>
                    ) : (<ul className="flex flex-col gap-2">
                        {emprestimos.map((book) => (
                            <li
                            key={book.id}
                            className="flex items-center justify-between gap-2 text-sm">
                                <span>
                                    <strong>{book.title}</strong> - {book.author}
                                </span>
                                <Button
                                variant="outline"
                                size="sm"
                                onClick={() => aoDevolver(book.id)}>
                                    Devolver
                                </Button>
                            </li>
                        ))}
                    </ul>)}
            </CardContent>
        </Card>
    )
}