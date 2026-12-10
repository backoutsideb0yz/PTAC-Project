import Button from "./ui/Button";
import { genres } from "../data/books";

// recebe o genero selecionado e a funcao para troca

function FilterBar({ selectedGenre, onSelectGenre }) {
  return (
    <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar por gênero">
      <Button
        variant={selectedGenre === "todos" ? "primary" : "outline"}
        aria-pressed={selectedGenre === "todos"}
        onClick={() => onSelectGenre("todos")}
      >
        Todos
      </Button>

      {genres.map((genre) => (
        <Button
          key={genre.id}
          variant={selectedGenre === genre.id ? "primary" : "outline"}
          aria-pressed={selectedGenre === genre.id}
          onClick={() => onSelectGenre(genre.id)}
        >
          {genre.label}
        </Button>
      ))}
    </div>
  );
}

export default FilterBar;