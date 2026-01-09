// Type definitions for MVP
// Add more types as you build features

export interface Note {
  id: string;
  title: string;
  content: string;
  color?: string;
  createdAt: Date;
  updatedAt: Date;
}
