import { useEffect, useState } from "react";
import "./App.css";

type Task = {
  id: number;
  title: string;
  subject: string;
  priority: string;
  deadline: string;
  completed: boolean;
};

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [deadline, setDeadline] = useState("");
  const [filter, setFilter] = useState("All");

  const [tasks, setTasks] = useState<Task[]>(() => {
    const saved = localStorage.getItem("tasks");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
  fetch("http://localhost:3001/tasks")
    .then((res) => res.json())
    .then((data) => setTasks(data))
    .catch((err) => console.error(err));
}, []);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

const addTask = async () => {
  if (title.trim() === "") return;

  const newTask = {
    title,
    subject,
    priority,
    dueDate: deadline,
  };

  try {
    await fetch("http://localhost:3001/tasks", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newTask),
    });

    const response = await fetch("http://localhost:3001/tasks");
    const data = await response.json();

    setTasks(data);

    setTitle("");
    setSubject("");
    setPriority("Medium");
    setDeadline("");
  } catch (error) {
    console.error(error);
  }
};

  const deleteTask = (id: number) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  const toggleTask = (id: number) => {
    setTasks(
      tasks.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    );
  };

  const filteredTasks = tasks.filter((task) => {
    if (filter === "Completed") return task.completed;
    if (filter === "Open") return !task.completed;
    return true;
  });

  return (
    <div className={darkMode ? "container dark" : "container"}>
      <h1>📚 StudySync</h1>
      <button className="dark-btn" onClick={() => setDarkMode(!darkMode)}>
  {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
</button>
      <p className="subtitle">
        Organize your studies smarter and faster
      </p>

      <div className="stats">
        <div>
          <strong>{tasks.length}</strong>
          <span>Total</span>
        </div>

        <div>
          <strong>{tasks.filter((t) => t.completed).length}</strong>
          <span>Completed</span>
        </div>

        <div>
          <strong>{tasks.filter((t) => !t.completed).length}</strong>
          <span>Open</span>
        </div>
      </div>

      <div className="form">
        <input
          type="text"
          placeholder="Task title..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          type="text"
          placeholder="Subject..."
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
        />

        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
        >
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>

        <input
          type="date"
          value={deadline}
          onChange={(e) => setDeadline(e.target.value)}
        />

        <button onClick={addTask}>Add Task</button>
      </div>

      <div className="filter-section">
        <button onClick={() => setFilter("All")}>All</button>
        <button onClick={() => setFilter("Open")}>Open</button>
        <button onClick={() => setFilter("Completed")}>
          Completed
        </button>
      </div>

      <div className="tasks">
        {filteredTasks.map((task) => (
          <div className="task-card" key={task.id}>
            <div className="task-info">
              <div className="task-top">
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => toggleTask(task.id)}
                />

                <h3 className={task.completed ? "done" : ""}>
                  {task.title}
                </h3>
              </div>

              <p>📖 {task.subject}</p>
              <p>⚡ Priority: {task.priority}</p>
              <p>📅 {task.deadline || "No deadline"}</p>
            </div>

            <button
              className="delete-btn"
              onClick={() => deleteTask(task.id)}
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;