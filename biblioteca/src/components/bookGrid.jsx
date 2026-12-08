import { BookCard } from "@/components/BookCard";

export function BookGrid({ books, loanedIds, onBorrowBook }) {
  if (books.length === 0) {
    return (
      <p className="rounded-xl border border-dashed border-stone-300 p-8 text-center text-sm text-stone-600 dark:border-stone-700 dark:text-stone-400">
        Nenhum livro encontrado para este gênero.
      </p>
    );
  }

  return (
    <section aria-label="Catálogo de livros" className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3">
      {books.map((book) => (
        <BookCard
          key={book.id}
          book={book}
          isLoaned={loanedIds.includes(book.id)}
          onBorrowBook={onBorrowBook}
        />
      ))}
    </section>
  );
}