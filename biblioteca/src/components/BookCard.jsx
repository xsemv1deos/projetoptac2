import { useState } from "react";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { eventBus } from "@/lib/lib/eventBus";

// Cor neutra de capa por genero para evitar dependencias de imagens externas
const GENRE_COVER_STYLES = {
  "Computer Science": "bg-sky-900 text-sky-100 dark:bg-sky-950 dark:text-sky-200",
  "Science Fiction": "bg-indigo-900 text-indigo-100 dark:bg-indigo-950 dark:text-indigo-200",
  History: "bg-amber-900 text-amber-100 dark:bg-amber-950 dark:text-amber-200",
  Philosophy: "bg-emerald-900 text-emerald-100 dark:bg-emerald-950 dark:text-emerald-200",
  Fantasy: "bg-purple-900 text-purple-100 dark:bg-purple-950 dark:text-purple-200",
};

/**
 * Simula consulta assincrona ao acervo usando Promise e setTimeout.
 * @param {{ id: string, title: string, available: boolean }} book
 * @returns {Promise<boolean>}
 */
function checkBookAvailabilityAsync(book) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(Boolean(book.available));
    }, 650);
  });
}

export function BookCard({ book, isLoaned, onBorrowBook }) {
  // Desestruturacao exigida no RF1
  const { id, title, author, genre, pages, available } = book;

  const [isChecking, setIsChecking] = useState(false);
  const [availabilityStatus, setAvailabilityStatus] = useState(null);

  const coverStyle =
    GENRE_COVER_STYLES[genre] ||
    "bg-stone-800 text-stone-100 dark:bg-stone-800 dark:text-stone-200";
  const initial = title.trim().charAt(0).toUpperCase() || "B";

  async function handleCheckAvailability() {
    setIsChecking(true);
    setAvailabilityStatus(null);

    // Ordem no event loop: sincrono -> microtask (await / .then) -> macrotask (setTimeout)
    const isAvailableNow = await checkBookAvailabilityAsync(book);

    const statusMessage = isAvailableNow
      ? "Disponível para empréstimo"
      : "Indisponível no momento";

    setAvailabilityStatus(statusMessage);
    setIsChecking(false);

    eventBus.emit("activity", {
      id: `${id}-check-${Date.now()}`,
      message: `Consulta de disponibilidade em "${title}": ${statusMessage}`,
    });
  }

  const borrowDisabled = !available || isLoaned;
  let borrowButtonText = "Emprestar";
  if (!available) {
    borrowButtonText = "Indisponível";
  } else if (isLoaned) {
    borrowButtonText = "Emprestado";
  }

  return (
    <Card className="group flex h-full flex-col justify-between border-stone-200 bg-white transition-shadow duration-200 hover:shadow-lg dark:border-stone-800 dark:bg-stone-900">
      <div>
        <div
          className={`flex h-28 items-center justify-between rounded-t-xl px-5 transition-transform duration-200 group-hover:scale-[1.01] ${coverStyle}`}
        >
          <span className="text-3xl font-bold tracking-wider">{initial}</span>
          <span className="rounded-md bg-black/25 px-2.5 py-1 text-xs font-medium">
            {genre}
          </span>
        </div>

        <CardHeader className="pb-2">
          <CardTitle className="text-base leading-snug text-stone-900 dark:text-stone-100">
            {title}
          </CardTitle>
          <p className="text-sm text-stone-600 dark:text-stone-400">{author}</p>
        </CardHeader>

        <CardContent className="space-y-2 text-xs text-stone-600 dark:text-stone-400">
          <div className="flex items-center justify-between">
            <span>{pages} páginas</span>
            <span
              className={
                available
                  ? "font-semibold text-emerald-700 dark:text-emerald-400"
                  : "font-semibold text-rose-700 dark:text-rose-400"
              }
            >
              {available ? "No acervo" : "Emprestado / Indisponível"}
            </span>
          </div>

          {isChecking && (
            <p className="rounded bg-amber-50 px-2.5 py-1.5 font-medium text-amber-800 dark:bg-amber-950/60 dark:text-amber-300">
              Consultando...
            </p>
          )}

          {!isChecking && availabilityStatus && (
            <p className="rounded bg-stone-100 px-2.5 py-1.5 font-medium text-stone-800 dark:bg-stone-800 dark:text-stone-200">
              {availabilityStatus}
            </p>
          )}
        </CardContent>
      </div>

      <CardFooter className="flex flex-wrap gap-2 pt-3">
        <Button
          type="button"
          size="sm"
          disabled={borrowDisabled}
          onClick={() => onBorrowBook(book)}
          className="cursor-pointer bg-amber-600 text-white hover:bg-amber-700 focus-visible:ring-2 focus-visible:ring-amber-600 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-amber-500 dark:text-stone-950 dark:hover:bg-amber-400"
        >
          {borrowButtonText}
        </Button>

        <Button
          type="button"
          variant="outline"
          size="sm"
          disabled={isChecking}
          onClick={handleCheckAvailability}
          className="cursor-pointer border-stone-300 text-stone-700 hover:bg-stone-100 focus-visible:ring-2 focus-visible:ring-amber-600 dark:border-stone-700 dark:text-stone-200 dark:hover:bg-stone-800"
        >
          Consultar disponibilidade
        </Button>
      </CardFooter>
    </Card>
  );
}