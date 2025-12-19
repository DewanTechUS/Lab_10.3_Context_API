import { useTodos } from "../contexts/TodoContext";
import { useFilter } from "../contexts/FilterContext";
import { TodoItem } from "./TodoItem";

export function TodoList() {
  const { todos, clearCompleted } = useTodos();
  const { filter } = useFilter();

  const visibleTodos = todos.filter((t) => {
    if (filter === "active") return !t.completed;
    if (filter === "completed") return t.completed;
    return true;
  });

  return (
    <div>
      <div className="row spaceBetween">
        <p>Filter: <strong>{filter}</strong></p>
        <button className="btn" onClick={clearCompleted}>
          Clear Completed
        </button>
      </div>

      {visibleTodos.length === 0 ? (
        <p className="muted">No todos yet! Add one above.</p>
      ) : (
        <ul className="list">
          {visibleTodos.map((todo) => (
            <TodoItem key={todo.id} todo={todo} />
          ))}
        </ul>
      )}
    </div>
  );
}
