export type Theme = "light" | "dark";
export type VisibilityFilter = "all" | "active" | "completed";

export interface Todo {
  id: string;
  text: string;
  completed: boolean;
}
