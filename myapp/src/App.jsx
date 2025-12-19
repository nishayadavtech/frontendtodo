import React, { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  // Get tasks
  const fetchTasks = async () => {
    const res = await axios.get("http://localhost:5500/tasks");
    setTasks(res.data);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // Add task
  const addTask = async () => {
    if (!task) return;
    await axios.post("http://localhost:5500/tasks", { task });
    setTask("");
    fetchTasks();
  };

  // Update task
  const updateTask = async (id, completed) => {
    await axios.put(`http://localhost:5500/tasks/${id}`, { completed });
    fetchTasks();
  };

  // Delete task
  const deleteTask = async (id) => {
    await axios.delete(`http://localhost:5500/tasks/${id}`);
    fetchTasks();
  };

  return (
    <div className="container">
      <h2>Simple To-Do App</h2>

      <input
        type="text"
        placeholder="Enter task"
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />
      <button onClick={addTask}>Add</button>

      <ul>
        {tasks.map((t) => (
          <li key={t.id}>
            <span style={{ textDecoration: t.completed ? "line-through" : "" }}>
              {t.task}
            </span>

            <input
              type="checkbox"
              checked={t.completed}
              onChange={() => updateTask(t.id, !t.completed)}
            />

            <button onClick={() => deleteTask(t.id)}>X</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
