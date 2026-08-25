import { defineStore } from 'pinia';

export type ToastType = 'success' | 'error' | 'info';

export interface Toast {
  id: number;
  type: ToastType;
  message: string;
}

let nextId = 1;

export const useToastStore = defineStore('toast', {
  state: () => ({
    toasts: [] as Toast[],
  }),
  actions: {
    push(type: ToastType, message: string, duration = 4000) {
      const id = nextId++;
      this.toasts.push({ id, type, message });
      setTimeout(() => this.remove(id), duration);
    },
    remove(id: number) {
      this.toasts = this.toasts.filter((t) => t.id !== id);
    },
    success(message: string, duration?: number) {
      this.push('success', message, duration);
    },
    error(message: string, duration?: number) {
      this.push('error', message, duration);
    },
    info(message: string, duration?: number) {
      this.push('info', message, duration);
    },
  },
});
