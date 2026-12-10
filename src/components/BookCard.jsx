import { BookOpen } from "lucide-react";
import Card from "./ui/Card";
import { genres } from "../data/books";

function BookCard({ book }) {
  // Procura o gênero do livro para pegar o nome e as cores da capa
  const genre = genres.find((g) => g.id === book.genre);

  return (
    <Card className="overflow-hidden transition duration-200 hover:-translate-y-1 hover:shadow-lg focus-within:ring-2 focus-within:ring-amber-500">
      <div
        className={`flex h-40 flex-col items-center justify-center gap-2 bg-gradient-to-br ${genre.coverColors} text-white`}
      >
        <BookOpen className="h-10 w-10 opacity-90" />
        <span className="text-xs font-medium uppercase tracking-widest">{genre.label}</span>
      </div>

      <div className="space-y-2 p-4">
        <h3 className="font-semibold leading-snug">{book.title}</h3>
        <p className="text-sm text-stone-600 dark:text-stone-300">{book.author}</p>
        <p className="text-xs text-stone-500 dark:text-stone-400">{book.pages} páginas</p>

        <span
          className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-medium ${
            book.available
              ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-200"
              : "bg-stone-200 text-stone-600 dark:bg-stone-700 dark:text-stone-300"
          }`}
        >
          {book.available ? "Disponível" : "Indisponível"}
        </span>
      </div>
    </Card>
  );
}

export default BookCard;