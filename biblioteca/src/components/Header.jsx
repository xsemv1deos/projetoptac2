import { BookOpen, Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Header({ libraryName, loansCount, isDarkMode, onToggleTheme }) {
  // Contador derivado diretamente do tamanho do array de emprestimos ativos
  const loansLabel = `Empréstimos (${loansCount})`;

  return (
    <header className="border-b border-stone-200 bg-white/90 backdrop-blur dark:border-stone-800 dark:bg-stone-900/90">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-600 text-white dark:bg-amber-500 dark:text-stone-950">
            <BookOpen className="h-5 w-5" />
          </span>
          <div>
            <h1 className="text-lg font-bold tracking-tight text-stone-900 dark:text-stone-100">
              {libraryName}
            </h1>
            <p className="hidden text-xs text-stone-500 dark:text-stone-400 sm:inline">
              Acervo aberto para consulta e empréstimo local
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span
            aria-live="polite"
            className="rounded-full bg-amber-100 px-3 py-1.5 text-xs font-semibold text-amber-900 dark:bg-amber-950 dark:text-amber-200"
          >
            {loansLabel}
          </span>

          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={onToggleTheme}
            aria-label="Alternar tema claro ou escuro"
            className="cursor-pointer border-stone-300 bg-white text-stone-800 hover:bg-stone-100 focus-visible:ring-2 focus-visible:ring-amber-600 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-100 dark:hover:bg-stone-700"
          >
            {isDarkMode ? (
              <>
                <Sun className="mr-1.5 h-4 w-4 text-amber-400" />
                <span className="hidden sm:inline">Claro</span>
              </>
            ) : (
              <>
                <Moon className="mr-1.5 h-4 w-4 text-stone-700" />
                <span className="hidden sm:inline">Escuro</span>
              </>
            )}
          </Button>
        </div>
      </div>
    </header>
  );
}