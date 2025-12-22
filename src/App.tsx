import { ThemeToggleButton } from "./components/ThemeToggleButton";
import { TodoInput } from "./components/TodoInput";
import { FilterButtons } from "./components/FilterButtons";
import { TodoList } from "./components/TodoList";
import { useTheme } from "./contexts/ThemeContext";

export default function App() {
  const { theme } = useTheme();

  return (
    <div className={`app ${theme}`}>
      <div className="topbar">
        <ThemeToggleButton />
      </div>

      <header className="header">
        <h1>Dewan Mahmud Todo App (React)</h1>
        <p className="subtitle">Context API Lab Per Scholas</p>

        <p className="meta">
          Dewan Mahmud (Rocky)  Software Engineering Student at Per Scholas
        </p>

        <p className="description">
          This lab helped me understand Reacts's parent-child structure and how data flows through components.
          The flowchart shared by my instructor, Mr. Bryan, helped me visualize how changes at the parent
          level (like theme) automatically affect child components. I also learned why prop drilling becomes
          difficult in larger apps and how Context API helps manage shared state more efficiently.
        </p>
      </header>

      <main className="main">
        <TodoInput />
        <FilterButtons />
        <TodoList />
      </main>
      
    </div>
  );
}
