import { useState } from "react";
import { books, genres } from "@/src/data/books";
import { eventBus } from "@/lib/lib/eventBus";
import { Header } from "@/components/Header";
import { FilterBar } from "@/components/FilterBar";
import { BookGrid } from "@/components/bookGrid";
import { LoanPanel } from "@/components/loanPanel";
import { ReservationForm } from "@/components/reservationForm";
import { ActivityPanel } from "@/components/ActivityPanel";
import { Footer } from "@/components/Footer";

const LIBRARY_NAME = "Biblioteca Meridiano";

export default function App() {
  // Estado elevado do filtro de genero 
  const [activeGenre, setActiveGenre] = useState("All");

  // Lista de emprestimos ativos; o contador e derivado de loans.length 
  const [loans, setLoans] = useState([]);

  // Alternancia de tema claro/escuro aplicada no elemento raiz da aplicacao 
  const [isDarkMode, setIsDarkMode] = useState(false);

  const filteredBooks =
    activeGenre === "All"
      ? books
      : books.filter((book) => book.genre === activeGenre);

  const loanedIds = loans.map((loan) => loan.id);

  function handleSelectGenre(genre) {
    setActiveGenre(genre);
    eventBus.emit("activity", {
      id: `filter-${genre}-${Date.now()}`,
      message: `Filtro aplicado: ${genre === "All" ? "Todos" : genre}`,
    });
  }

  function handleBorrowBook(book) {
    // Impede emprestimo de livros indisponiveis ou ja emprestados
    if (!book.available || loanedIds.includes(book.id)) return;

    setLoans((prevLoans) => {
      if (prevLoans.some((item) => item.id === book.id)) {
        return prevLoans;
      }
      return [...prevLoans, book];
    });

    eventBus.emit("activity", {
      id: `loan-${book.id}-${Date.now()}`,
      message: `Livro emprestado: "${book.title}"`,
    });
  }

  function handleReturnBook(bookId) {
    const targetBook = loans.find((item) => item.id === bookId);
    setLoans((prevLoans) => prevLoans.filter((item) => item.id !== bookId));

    if (targetBook) {
      eventBus.emit("activity", {
        id: `return-${bookId}-${Date.now()}`,
        message: `Livro devolvido: "${targetBook.title}"`,
      });
    }
  }

  function handleToggleTheme() {
    setIsDarkMode((prev) => !prev);
  }

  return (
    <div className={isDarkMode ? "dark" : ""}>
      <div className="min-h-screen bg-stone-50 text-stone-900 transition-colors duration-200 dark:bg-stone-950 dark:text-stone-100">
        <Header
          libraryName={LIBRARY_NAME}
          loansCount={loans.length}
          isDarkMode={isDarkMode}
          onToggleTheme={handleToggleTheme}
        />

        <main className="mx-auto max-w-6xl px-4 py-6">
          <div id="catalogo">
            <FilterBar
              genres={genres}
              activeGenre={activeGenre}
              onSelectGenre={handleSelectGenre}
            />

            <BookGrid
              books={filteredBooks}
              loanedIds={loanedIds}
              onBorrowBook={handleBorrowBook}
            />
          </div>

          <section
            aria-label="Empréstimos, reservas e atividade"
            className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3"
          >
            <LoanPanel loans={loans} onReturnBook={handleReturnBook} />

            <div id="reserva">
              <ReservationForm books={books} />
            </div>

            <div id="atividade">
              <ActivityPanel />
            </div>
          </section>
        </main>

        <Footer libraryName={LIBRARY_NAME} />
      </div>
    </div>
  );
}