import { useState } from "react";
import type { Todo } from "../types";
import { useTodos } from "../contexts/TodoContext";

export function TodoItem({ todo }: { todo: Todo }) {
  const { toggleTodo, deleteTodo, editTodo } = useTodos();
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(todo.text);

  const save = () => {
    editTodo(todo.id, draft);
    setEditing(false);
  };

  return (
    <li className="item">
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => toggleTodo(todo.id)}
      />

      {editing ? (
        <input
          className="input"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
        />
      ) : (
        <span className={todo.completed ? "done" : ""}>{todo.text}</span>
      )}

      <div className="row">
        {editing ? (
          <>
            <button className="btn" onClick={save}>Save</button>
            <button
              className="btn"
              onClick={() => {
                setDraft(todo.text);
                setEditing(false);
              }}
            >
              Cancel
            </button>
          </>
        ) : (
          <>
            <button className="btn" onClick={() => setEditing(true)}>Edit</button>
            <button className="btn" onClick={() => deleteTodo(todo.id)}>Delete</button>
          </>
        )}
      </div>
    </li>
  );
}
