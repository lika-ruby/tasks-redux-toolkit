import { useDispatch } from "react-redux";
import { deleteTask, toggleCompleted } from "../../redux/actions.js";
import { Button, Checkbox, Li, Text } from "./TaskItem.js";

export const TasksItem = ({ id, text, completed }) => {
  const dispatch = useDispatch();

  const handleDelete = () => dispatch(deleteTask(id));
  const handleToggle = () => dispatch(toggleCompleted(id));

  return (
    <Li>
      <Checkbox type="checkbox" checked={completed} onChange={handleToggle} />
      <Text>{text}</Text>
      <Button onClick={handleDelete}>x</Button>
    </Li>
  );
};
