import { useEffect, useState } from "react";
import { eventBus } from "@/lib/lib/eventBus";

const MAX_ACTIVITIES = 5;

export function ActivityPanel() {
  const [activities, setActivities] = useState([]);

  useEffect(() => {
    function handleNewActivity(item) {
      setActivities((prev) => [item, ...prev].slice(0, MAX_ACTIVITIES));
    }

    // Inscricao no Observer e cancelamento obrigatorio no cleanup
    const unsubscribe = eventBus.subscribe("activity", handleNewActivity);
    return () => {
      unsubscribe();
    };
  }, []);

  return (
    <div className="rounded-xl border border-stone-200 bg-white p-5 dark:border-stone-800 dark:bg-stone-900">
      <h2 className="mb-3 text-base font-semibold text-stone-900 dark:text-stone-100">
        Atividade recente
      </h2>

      {activities.length === 0 ? (
        <p className="text-sm text-stone-500 dark:text-stone-400">
          Nenhuma atividade registrada ainda.
        </p>
      ) : (
        <ul className="space-y-2">
          {activities.map((activity) => (
            <li
              key={activity.id}
              className="rounded-lg bg-stone-50 px-3 py-2 text-xs text-stone-700 dark:bg-stone-800/70 dark:text-stone-300"
            >
              {activity.message}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}