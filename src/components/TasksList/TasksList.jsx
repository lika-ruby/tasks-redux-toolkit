import { TasksItem } from "../TaskItem/TaskItem.jsx";
import { Ul } from "./TasksList.js";

export const TasksList = ({ tasks }) => {
  return (
    <Ul>
      {tasks.map((task) => (
        <TasksItem
          key={task.id}
          id={task.id}
          text={task.text}
          completed={task.completed}
        />
      ))}
    </Ul>
  );
};
