import { Library } from "lucide-react";

// titulo
function Header() {
  return (
    <header className="border-b border-stone-200 bg-white dark:border-stone-700 dark:bg-stone-900">
      <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-4">
        <Library className="h-7 w-7 text-amber-600 dark:text-amber-400" />
        <h1 className="text-xl font-semibold tracking-tight">Biblioteca Digital</h1>
      </div>
    </header>
  );
}

export default Header;