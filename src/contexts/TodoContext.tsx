import React, { createContext, useContext, useEffect, useState } from "react";
import type { Todo } from "../types";
import { loadFromStorage, saveToStorage } from "../utils/storage";

const TODOS_KEY = "lab3-context-todo-todos";

type TodoContextValue = {
  todos: Todo[];
  addTodo: (text: string) => void;
  toggleTodo: (id: string) => void;
  deleteTodo: (id: string) => void;
  editTodo: (id: string, newText: string) => void;
  clearCompleted: () => void;
};

const TodoContext = createContext<TodoContextValue | undefined>(undefined);

function makeId() {
  return `${Date.now()}_${Math.random().toString(16).slice(2)}`;
}

export function TodoProvider({ children }: { children: React.ReactNode }) {
  const [todos, setTodos] = useState<Todo[]>(() =>
    loadFromStorage<Todo[]>(TODOS_KEY, [])
  );

  useEffect(() => {
    saveToStorage(TODOS_KEY, todos);
  }, [todos]);

  const addTodo = (text: string) => {
    const clean = text.trim();
    if (!clean) return;
    const newTodo: Todo = { id: makeId(), text: clean, completed: false };
    setTodos((prev) => [newTodo, ...prev]);
  };

  const toggleTodo = (id: string) => {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  const deleteTodo = (id: string) => {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  };

  const editTodo = (id: string, newText: string) => {
    const clean = newText.trim();
    if (!clean) return;
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, text: clean } : t))
    );
  };

  const clearCompleted = () => {
    setTodos((prev) => prev.filter((t) => !t.completed));
  };

  return (
    <TodoContext.Provider
      value={{ todos, addTodo, toggleTodo, deleteTodo, editTodo, clearCompleted }}
    >
      {children}
    </TodoContext.Provider>
  );
}

export function useTodos() {
  const todocontext = useContext(TodoContext);
  if (!todocontext) throw new Error("useTodos use it inside TodoProvider");
  return todocontext;
}
