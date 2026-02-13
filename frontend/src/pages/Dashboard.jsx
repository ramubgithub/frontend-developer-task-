import { useEffect, useState } from "react";
import api from "../services/api";

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");

  const loadTasks = async () => {
    const res = await api.get("/tasks");
    setTasks(res.data);
  };

  const addTask = async () => {
    if (!title) return;
    await api.post("/tasks", { title });
    setTitle("");
    loadTasks();
  };

  const deleteTask = async id => {
    await api.delete(`/tasks/${id}`);
    loadTasks();
  };

  useEffect(() => {
    loadTasks();
  }, []);

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between">
        <h3>Dashboard</h3>
        <button
          className="btn btn-danger"
          onClick={() => {
            localStorage.clear();
            window.location = "/login";
          }}
        >
          Logout
        </button>
      </div>

      <div className="mt-3">
        <input
          className="form-control mb-2"
          value={title}
          onChange={e => setTitle(e.target.value)}
          placeholder="New task"
        />
        <button className="btn btn-primary mb-3" onClick={addTask}>
          Add Task
        </button>

        {tasks.map(task => (
          <div
            key={task._id}
            className="card p-2 mb-2 d-flex flex-row justify-content-between"
          >
            <span>{task.title}</span>
            <button
              className="btn btn-sm btn-danger"
              onClick={() => deleteTask(task._id)}
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
