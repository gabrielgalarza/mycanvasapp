// Simple localStorage utilities for MVP
// Upgrade to database later

const STORAGE_KEY = "canvas-note";

export const storage = {
  save: (content: string) => {
    if (typeof window !== "undefined") {
      localStorage.setItem(STORAGE_KEY, content);
    }
  },

  load: (): string | null => {
    if (typeof window !== "undefined") {
      return localStorage.getItem(STORAGE_KEY);
    }
    return null;
  },

  clear: () => {
    if (typeof window !== "undefined") {
      localStorage.removeItem(STORAGE_KEY);
    }
  },
};
