class EventBus {
  constructor() {
    this.listeners = new Map();
  }

  subscribe(eventName, callback) {
    if (!this.listeners.has(eventName)) {
      this.listeners.set(eventName, new Set());
    }
    this.listeners.get(eventName).add(callback);

    return () => {
      this.unsubscribe(eventName, callback);
    };
  }

  on(eventName, callback) {
    return this.subscribe(eventName, callback);
  }

  unsubscribe(eventName, callback) {
    const callbacks = this.listeners.get(eventName);
    if (!callbacks) return;
    callbacks.delete(callback);
    if (callbacks.size === 0) {
      this.listeners.delete(eventName);
    }
  }

  off(eventName, callback) {
    this.unsubscribe(eventName, callback);
  }

  emit(eventName, payload) {
    const callbacks = this.listeners.get(eventName);
    if (!callbacks) return;
    callbacks.forEach((callback) => {
      callback(payload);
    });
  }
}

export const eventBus = new EventBus();