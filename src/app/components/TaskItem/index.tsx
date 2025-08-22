import { Task } from "@/app/utils/Task";
import styled from "styled-components";

const Item = styled.li.withConfig({
  shouldForwardProp: (prop) => prop !== "completed",
})<{ completed: boolean }>`
  text-decoration: ${(props) => (props.completed ? "line-through" : "none")};
  color: ${(props) => (props.completed ? "#000" : "#000")};
  padding: 0.5rem;
`;

interface Props {
  task: Task;
  toggleComplete: (id: number) => void;
  deleteTask: (id: number) => void;
}

export const TaskItem = ({ task, toggleComplete, deleteTask }: Props) => (
  <Item completed={task.completed}>
    <input
      type="checkbox"
      checked={task.completed}
      onChange={() => toggleComplete(task.id)}
    />
    {task.text}
    <button onClick={() => deleteTask(task.id)}>❌</button>
  </Item>
);
