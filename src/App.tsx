import { ThemeToggleButton } from "./components/ThemeToggleButton";
import { TodoInput } from "./components/TodoInput";
import { FilterButtons } from "./components/FilterButtons";
import { TodoList } from "./components/TodoList";
import { useTheme } from "./contexts/ThemeContext";

export default function App() {
  const { theme } = useTheme();

  return (
    <div className={`app ${theme}`}>
      <header className="row spaceBetween">
        <h1>Dewan Mahmud Todo App React </h1>
        <h5>Context API</h5>
        <h6>
          Dewan Mahmud (Rocky) Software Engineering Student at Per Scholas
        </h6>
        <ThemeToggleButton />
      </header>

      <TodoInput />
      <FilterButtons />
      <TodoList />
    </div>
  );
}
