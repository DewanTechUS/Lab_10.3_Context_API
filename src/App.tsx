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
        <h6>
          This project helped me realize how powerful and interesting React is,
          which makes sense given that it was created by Facebook (Meta). I
          gained a strong understanding of React's parent-child component
          structure and how data flows from parent components to their children.
          The flowchart shared by my instructor, Mr. Bryan, helped me visualize
          how changes at the parent level such as a theme or color automatically
          affect all child components. I also learned about prop drilling and
          why it can become challenging in larger component trees, which made me
          appreciate the value of the Context API for managing shared state
          efficiently.
        </h6>
        <ThemeToggleButton />
      </header>

      <TodoInput />
      <FilterButtons />
      <TodoList />
    </div>
  );
}
