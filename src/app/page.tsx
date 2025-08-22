'use client'
import { useEffect, useState } from "react";
import styled from "styled-components";
import { TaskItem } from "./components/TaskItem";
import { Task } from "./utils/Task";

const Wrapper = styled.div`
  min-height: 100vh;
  padding: 10rem;
  background-image: url("sea.jpg");
  background-size: cover;
  background-position: center;
  color: #fff;
  display: flex;
  flex-direction: column;
  color: black;
  
 @media (max-width: 768px) {
    padding: 1rem;
  }
  
  @media (max-width: 480px) {
    padding: 0.5rem;
  }

  input {
    padding: 0.5rem;
    border-radius: 5px;
    border: none;
    font-size: 1rem;
  }

  button {
    padding: 0.5rem 1rem;
    border: none;
    border-radius: 5px;
    background-color: #ff8c42;
    color: white;
    cursor: pointer;
    font-weight: bold;
    transition: background-color 0.3s ease;

    &:hover {
      background-color: #e07b2f;
    }

    @media (max-width: 600px) {
      flex-direction: column;

      input, button {
        width: 100%;
      }
    }
  }
`;

export default function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [input, setInput] = useState("");

  // Load tasks from localStorage on first render
  useEffect(() => {
    const stored = localStorage.getItem("tasks");
    if (stored) {
      setTasks(JSON.parse(stored));
    }
  }, []);

  // Save tasks to localStorage whenever tasks state changes
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    if (!input) return;
    const newTask: Task = { id: Date.now(), text: input, completed: false };
    setTasks([...tasks, newTask]);
    setInput("");
  };

  const toggleComplete = (id: number) =>
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));

  const deleteTask = (id: number) => 
    setTasks(tasks.filter(t => t.id !== id));

  return (
    <Wrapper>
      <h1>📝 Start Your Day With Task</h1>
      <div style={{ display: "flex", gap: "0.5rem", marginBottom: "1rem" }}>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Add task..."
        />
        <button onClick={addTask}>Add</button>
      </div>
      <ul>
        {tasks.map(task => (
          <TaskItem
            key={task.id}
            task={task}
            toggleComplete={toggleComplete}
            deleteTask={deleteTask}
          />
        ))}
      </ul>
    </Wrapper>
  );
}

