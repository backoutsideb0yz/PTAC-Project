import BookCard from "./BookCard";
import { books } from "../data/books";

function BookGrid({ selectedGenre }) {

  // se for todos mostra tudo, senão só os livros do gênero escolhido
  // Isso é calculado a cada render, então não precisa de outro estado.

  const visibleBooks =
    selectedGenre === "todos"
      ? books
      : books.filter((book) => book.genre === selectedGenre);

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3">
      {visibleBooks.map((book) => (
        <BookCard key={book.id} book={book} />
      ))}
    </div>
  );
}

export default BookGrid;