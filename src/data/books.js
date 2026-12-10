// generos literarios e o id é o que os livros usam para se ligar ao genero
export const genres = [
  { id: "romance", label: "Romance", coverColors: "from-rose-400 to-rose-700" },
  { id: "fantasia", label: "Fantasia", coverColors: "from-emerald-400 to-emerald-700" },
  { id: "ficcao-cientifica", label: "Ficção Científica", coverColors: "from-sky-400 to-indigo-700" },
  { id: "tecnologia", label: "Tecnologia", coverColors: "from-slate-400 to-slate-700" },
  { id: "historia", label: "História", coverColors: "from-amber-400 to-amber-700" },
  { id: "suspense", label: "Suspense", coverColors: "from-purple-500 to-fuchsia-800" },
];

// catalago de livros, cada livro possui um unico id
export const books = [
  { id: 1, title: "Dom Casmurro", author: "Machado de Assis", genre: "romance", pages: 256, available: true },
  { id: 2, title: "Memórias Póstumas de Brás Cubas", author: "Machado de Assis", genre: "romance", pages: 368, available: true },
  { id: 3, title: "O Hobbit", author: "J.R.R. Tolkien", genre: "fantasia", pages: 336, available: true },
  { id: 4, title: "A Sociedade do Anel", author: "J.R.R. Tolkien", genre: "fantasia", pages: 576, available: true },
  { id: 5, title: "1984", author: "George Orwell", genre: "ficcao-cientifica", pages: 328, available: false },
  { id: 6, title: "Duna", author: "Frank Herbert", genre: "ficcao-cientifica", pages: 688, available: true },
  { id: 7, title: "Código Limpo", author: "Robert C. Martin", genre: "tecnologia", pages: 464, available: true },
  { id: 8, title: "JavaScript: O Guia Definitivo", author: "David Flanagan", genre: "tecnologia", pages: 1080, available: false },
  { id: 9, title: "Sapiens", author: "Yuval Noah Harari", genre: "historia", pages: 464, available: true },
  { id: 10, title: "Armas, Germes e Aço", author: "Jared Diamond", genre: "historia", pages: 480, available: true },
  { id: 11, title: "Assassinato no Expresso do Oriente", author: "Agatha Christie", genre: "suspense", pages: 256, available: false },
  { id: 12, title: "O Silêncio dos Inocentes", author: "Thomas Harris", genre: "suspense", pages: 368, available: true },
];