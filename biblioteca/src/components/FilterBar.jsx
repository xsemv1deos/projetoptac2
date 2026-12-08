import { Button } from "@/components/ui/button";

export function FilterBar({ genres, activeGenre, onSelectGenre }) {
  return (
    <nav aria-label="Filtro por gênero" className="my-6">
      <div className="flex flex-wrap items-center gap-2">
        {genres.map((genre) => {
          const isSelected = genre === activeGenre;

          return (
            <Button
              key={genre}
              type="button"
              variant={isSelected ? "default" : "outline"}
              size="sm"
              aria-pressed={isSelected}
              onClick={() => onSelectGenre(genre)}
              className={
                isSelected
                  ? "cursor-pointer bg-amber-600 text-white hover:bg-amber-700 focus-visible:ring-2 focus-visible:ring-amber-600 dark:bg-amber-500 dark:text-stone-950 dark:hover:bg-amber-400"
                  : "cursor-pointer border-stone-300 bg-white text-stone-700 hover:bg-stone-100 focus-visible:ring-2 focus-visible:ring-amber-600 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-300 dark:hover:bg-stone-800"
              }
            >
              {genre === "All" ? "Todos" : genre}
            </Button>
          );
        })}
      </div>
    </nav>
  );
}
