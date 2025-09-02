const express = require("express");
const fs = require("fs");
const path = require("path");
const cors = require("cors");

const app = express();
const PORT = 4000;

const filePath = path.join(__dirname, "data", "tasks.json");

app.use(cors());
app.use(express.json());

// Read tasks
app.get("/api/tasks", (req, res) => {
  try {
    const data = fs.readFileSync(filePath, "utf-8");
    res.json(JSON.parse(data));
  } catch (err) {
    res.status(500).json({ error: "Failed to read tasks.json" });
  }
});

// Add task
app.post("/api/tasks", (req, res) => {
  try {
    const { title, description, status } = req.body;
    const data = fs.readFileSync(filePath, "utf-8");
    const tasks = JSON.parse(data);

    const newTask = {
      id: Date.now(),
      title,
      description,
      status,
    };

    tasks.push(newTask);
    fs.writeFileSync(filePath, JSON.stringify(tasks, null, 2));

    res.status(201).json(newTask);
  } catch (err) {
    res.status(500).json({ error: "Failed to save new task" });
  }
});

app.listen(PORT, () => {
  console.log(`✅ Mock API running at http://localhost:${PORT}/api/tasks`);
});
