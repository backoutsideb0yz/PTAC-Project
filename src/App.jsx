import { useState } from "react";
import Header from "./components/Header";
import FilterBar from "./components/FilterBar";
import BookGrid from "./components/BookGrid";
import Footer from "./components/Footer";

function App() {

  const [selectedGenre, setSelectedGenre] = useState("todos");

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900 dark:bg-stone-900 dark:text-stone-100">
      <Header />

      <main className="mx-auto max-w-6xl space-y-6 px-4 py-8">
        <FilterBar selectedGenre={selectedGenre} onSelectGenre={setSelectedGenre} />
        <BookGrid selectedGenre={selectedGenre} />
      </main>

      <Footer />
    </div>
  );
}

export default App;