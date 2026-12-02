/**
 * Cria um barramento de eventos simples no padrao Observer
 * @returns {{ subscribe: Function, emit: Function }}
 */
function createEventBus() {
  // Map de tipo de evento -> conjunto de callbacks inscrito
  const listenersByType = new Map();

  function subscribe(eventType, listener) {
    if (!listenersByType.has(eventType)) {
      listenersByType.set(eventType, new Set());
    }
    const listeners = listenersByType.get(eventType);
    listeners.add(listener);

    // Retorna funcao de cancelamento (cleanup) para evitar inscricoes duplicadas
    return function unsubscribe() {
      listeners.delete(listener);
      if (listeners.size === 0) {
        listenersByType.delete(eventType);
      }
    };
  }

  function emit(eventType, payload) {
    const listeners = listenersByType.get(eventType);
    if (!listeners) return;

    listeners.forEach((listener) => {
      listener(payload);
    });
  }

  return { subscribe, emit };
}

export const eventBus = createEventBus(); 