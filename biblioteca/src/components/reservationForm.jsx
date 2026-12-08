import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { eventBus } from "@/lib/lib/eventBus";

// Validacao simples: exige '@' e ao menos um '.' apos o '@'
function isValidSimpleEmail(value) {
  const trimmed = value.trim();
  const atIndex = trimmed.indexOf("@");
  if (atIndex <= 0) return false;
  const domainPart = trimmed.slice(atIndex + 1);
  return domainPart.includes(".") && !domainPart.startsWith(".") && !domainPart.endsWith(".");
}

export function ReservationForm({ books }) {
  const [email, setEmail] = useState("");
  const [selectedBookId, setSelectedBookId] = useState(books[0]?.id || "");
  const [errorMessage, setErrorMessage] = useState("");
  const [confirmationMessage, setConfirmationMessage] = useState("");

  function handleEmailChange(event) {
    setEmail(event.target.value);
    if (errorMessage) {
      setErrorMessage("");
    }
  }

  function handleSubmit(event) {
    event.preventDefault();
    const trimmedEmail = email.trim();

    if (!trimmedEmail || !isValidSimpleEmail(trimmedEmail)) {
      setConfirmationMessage("");
      setErrorMessage("Digite seu e-mail para continuar.");
      return;
    }

    const chosenBook = books.find((item) => item.id === selectedBookId) || books[0];
    const bookTitle = chosenBook ? chosenBook.title : "livro selecionado";

    setErrorMessage("");
    setConfirmationMessage(
      `Reserva registrada para ${trimmedEmail} (${bookTitle}).`
    );
    setEmail("");

    eventBus.emit("activity", {
      id: `res-${Date.now()}`,
      message: `Reserva solicitada por ${trimmedEmail} para "${bookTitle}"`,
    });
  }

  return (
    <Card className="border-stone-200 bg-white dark:border-stone-800 dark:bg-stone-900">
      <CardHeader>
        <CardTitle className="text-base text-stone-900 dark:text-stone-100">
          Reserva por e-mail
        </CardTitle>
      </CardHeader>

      <CardContent>
        <form onSubmit={handleSubmit} noValidate className="space-y-3">
          <div>
            <label
              htmlFor="reservation-book"
              className="mb-1 block text-xs font-medium text-stone-700 dark:text-stone-300"
            >
              Livro de interesse
            </label>
            <select
              id="reservation-book"
              value={selectedBookId}
              onChange={(event) => setSelectedBookId(event.target.value)}
              className="w-full rounded-md border border-stone-300 bg-white px-3 py-2 text-sm text-stone-900 focus:border-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-600 dark:border-stone-700 dark:bg-stone-950 dark:text-stone-100"
            >
              {books.map((book) => (
                <option key={book.id} value={book.id}>
                  {book.title}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="reservation-email"
              className="mb-1 block text-xs font-medium text-stone-700 dark:text-stone-300"
            >
              Seu e-mail
            </label>
            <Input
              id="reservation-email"
              type="email"
              placeholder="leitor@exemplo.com"
              value={email}
              onChange={handleEmailChange}
              aria-invalid={Boolean(errorMessage)}
              className="border-stone-300 bg-white text-stone-900 focus-visible:ring-2 focus-visible:ring-amber-600 dark:border-stone-700 dark:bg-stone-950 dark:text-stone-100"
            />
          </div>

          {errorMessage && (
            <p role="alert" className="text-xs font-medium text-rose-600 dark:text-rose-400">
              {errorMessage}
            </p>
          )}

          {confirmationMessage && (
            <p className="rounded-md bg-emerald-50 px-3 py-2 text-xs font-medium text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
              {confirmationMessage}
            </p>
          )}

          <Button
            type="submit"
            className="w-full cursor-pointer bg-amber-600 text-white hover:bg-amber-700 focus-visible:ring-2 focus-visible:ring-amber-600 dark:bg-amber-500 dark:text-stone-950 dark:hover:bg-amber-400"
          >
            Reservar livro
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}