import { useState } from "react";
import { useDispatch } from "react-redux";
import { addTask } from "../../redux/actions.js";
import { Form, Input, Button } from "./TaskForm.js";

export const TaskForm = () => {
  const dispatch = useDispatch();
  const [text, setText] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;

    dispatch(addTask(text));
    setText("");
  };

  return (
    <Form onSubmit={handleSubmit}>
      <Input
        type="text"
        placeholder="Task name..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <Button type="submit">Add</Button>
    </Form>
  );
};
