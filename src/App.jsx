
import { useState } from "react";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([
    { id: 1, title: "Create React Project", status: "Completed" },
    { id: 2, title: "Configure Docker", status: "In Progress" },
    { id: 3, title: "Setup GitHub Actions", status: "Pending" }
  ]);

  const [title, setTitle] = useState("");

  const addTask = () => {
    if (!title.trim()) return;

    setTasks([
      ...tasks,
      { id: Date.now(), title, status: "Pending" }
    ]);

    setTitle("");
  };

  const updateStatus = (id, status) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, status } : task
    ));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  return (
    <div className="app">
      <aside className="sidebar">
        <h2>TaskFlow</h2>
        <p>Task Dashboard</p>
      </aside>

      <main className="main">
        <h1>Task Tracking Dashboard</h1>
        <p>Manage your team's work in one place.</p>

        <div className="stats">
          <div className="stat">
            <h3>{tasks.length}</h3>
            <p>Total Tasks</p>
          </div>

          <div className="stat">
            <h3>{tasks.filter(t => t.status === "Pending").length}</h3>
            <p>Pending</p>
          </div>

          <div className="stat">
            <h3>{tasks.filter(t => t.status === "In Progress").length}</h3>
            <p>In Progress</p>
          </div>

          <div className="stat">
            <h3>{tasks.filter(t => t.status === "Completed").length}</h3>
            <p>Completed</p>
          </div>
        </div>

        <section className="task-section">
          <h2>Add New Task</h2>

          <div className="add-task">
            <input
              placeholder="Enter task title..."
              value={title}
              onChange={e => setTitle(e.target.value)}
            />

            <button onClick={addTask}>Add Task</button>
          </div>
        </section>

        <section className="task-section">
          <h2>All Tasks</h2>

          {tasks.map(task => (
            <div className="task-card" key={task.id}>
              <div>
                <h3>{task.title}</h3>
                <span className={`status ${task.status.replace(" ", "-").toLowerCase()}`}>
                  {task.status}
                </span>
              </div>

              <div className="actions">
                <select
                  value={task.status}
                  onChange={e => updateStatus(task.id, e.target.value)}
                >
                  <option>Pending</option>
                  <option>In Progress</option>
                  <option>Completed</option>
                </select>

                <button
                  className="delete"
                  onClick={() => deleteTask(task.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}

          {tasks.length === 0 && <p>No tasks available.</p>}
        </section>
      </main>
    </div>
  );
}

export default App;
