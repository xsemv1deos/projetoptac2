import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export function LoanPanel({ loans, onReturnBook }) {
  return (
    <Card className="border-stone-200 bg-white dark:border-stone-800 dark:bg-stone-900">
      <CardHeader>
        <CardTitle className="text-base text-stone-900 dark:text-stone-100">
          Empréstimos ativos
        </CardTitle>
      </CardHeader>

      <CardContent>
        {loans.length === 0 ? (
          <p className="text-sm text-stone-500 dark:text-stone-400">
            Nenhum livro emprestado no momento.
          </p>
        ) : (
          <ul className="space-y-3">
            {loans.map((loan) => {
              const { id, title, author } = loan;
              return (
                <li
                  key={id}
                  className="flex items-center justify-between gap-3 rounded-lg border border-stone-200 p-3 dark:border-stone-800"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-stone-900 dark:text-stone-100">
                      {title}
                    </p>
                    <p className="truncate text-xs text-stone-500 dark:text-stone-400">
                      {author}
                    </p>
                  </div>

                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => onReturnBook(id)}
                    className="shrink-0 cursor-pointer border-stone-300 text-stone-700 hover:bg-stone-100 focus-visible:ring-2 focus-visible:ring-amber-600 dark:border-stone-700 dark:text-stone-200 dark:hover:bg-stone-800"
                  >
                    Devolver
                  </Button>
                </li>
              );
            })}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}