export function Footer({ libraryName }) {
  return (
    <footer className="mt-14 border-t border-stone-200 bg-white dark:border-stone-800 dark:bg-stone-900">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 py-6 text-xs text-stone-600 dark:text-stone-400 sm:flex-row sm:items-center">
        <div>
          <p className="font-semibold text-stone-800 dark:text-stone-200">{libraryName}</p>
          <p>Seg–Sex: 08h às 20h • Sáb: 09h às 13h</p>
        </div>

        <nav aria-label="Links institucionais" className="flex flex-wrap gap-4">
          <a
            href="#catalogo"
            className="hover:text-amber-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600 dark:hover:text-amber-400"
          >
            Catálogo
          </a>
          <a
            href="#reserva"
            className="hover:text-amber-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600 dark:hover:text-amber-400"
          >
            Reservas
          </a>
          <a
            href="#atividade"
            className="hover:text-amber-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600 dark:hover:text-amber-400"
          >
            Atividade
          </a>
        </nav>
      </div>
    </footer>
  );
}