export interface ToastMessage {
  id: number;
  text: string;
}

type Listener = (message: ToastMessage) => void;

const listeners = new Set<Listener>();
let counter = 0;

/** Show a small message at the bottom of the screen */
export function toast(text: string) {
  const message = { id: ++counter, text };
  listeners.forEach((listener) => listener(message));
}

export function subscribeToast(listener: Listener) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}
