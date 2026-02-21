import "./App.css";
import { TaskForm } from "./components/TaskForm/TaskForm.jsx";
import { TasksList } from "./components/TasksList/TasksList.jsx";
import { Filter } from "./components/Filter/Filter.jsx";
import { useSelector } from "react-redux";
import { Container } from "./components/Container/Container.jsx";

export const App = () => {
  const tasks = useSelector((state) => state.tasks);
  const filter = useSelector((state) => state.filters.status);

  // застосовуємо фільтр
  const filteredTasks = tasks.filter((task) => {
    if (filter === "active") return !task.completed;
    if (filter === "completed") return task.completed;
    return true; // all
  });

  return (
    <div>
      <Container>
        <TaskForm />
        <Filter />
        <TasksList tasks={filteredTasks} />
      </Container>
    </div>
  );
};
