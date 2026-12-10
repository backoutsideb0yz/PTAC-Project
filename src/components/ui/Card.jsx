// card generico com caixa, borda e fundo leve
function Card({ className = "", children, ...props }) {
  return (
    <div
      className={`rounded-xl border border-stone-200 bg-white shadow-sm dark:border-stone-700 dark:bg-stone-800 ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}

export default Card;