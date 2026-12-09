import { BookCard } from "@/components/BookCard";

import {books as livros} from '../src/datra/books'

export function BookGrid({ books, loanedIds, onBorrowBook }) {
  if (books.length === 0) {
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
