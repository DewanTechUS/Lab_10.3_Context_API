import { useState } from "react";
import { useTodos } from "../contexts/TodoContext";

export function TodoInput() {
  const { addTodo } = useTodos();
  const [text, setText] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    addTodo(text);
    setText("");
  };

  return (
    <form onSubmit={submit} className="row">
      <input
        className="input"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="input todo here"
      />
      <button className="btn" type="submit">
        Add
      </button>
    </form>
  );
}
