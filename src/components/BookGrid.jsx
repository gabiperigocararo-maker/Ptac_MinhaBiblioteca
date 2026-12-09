 import BookCard from "./BookCard";
 export default function BookGrid({ books, emprestimos, aoEmprestar }) {
    return (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
            {books.map((book) => (
                <BookCard
                 key={book.id} 
                 book={book}
                 emprestado={emprestimos.some((item) => item.id === book.id)}
                 aoEmprestar={aoEmprestar} />
            ))}
            </div>
    );
 }
