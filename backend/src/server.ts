import express from "express";
import cors from "cors";
import db from "./database";

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("StudySync backend is running 🚀");
});

app.post("/tasks", (req, res) => {
  const { title, subject, priority, dueDate } = req.body;

  db.run(
    `
    INSERT INTO tasks (title, subject, priority, dueDate)
    VALUES (?, ?, ?, ?)
    `,
    [title, subject, priority, dueDate],
    function (err) {
      if (err) {
        res.status(500).json({ error: err.message });
      } else {
        res.json({
          message: "Task created successfully ✅",
          taskId: this.lastID,
        });
      }
    }
  );
});

app.get("/tasks", (req, res) => {
  db.all("SELECT * FROM tasks", [], (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
    } else {
      res.json(rows);
    }
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});