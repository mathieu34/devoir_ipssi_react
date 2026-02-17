const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

// Données en RAM
let tasks = [
  { id: Date.now(), label: "Première tâche", isDone: false },
];

// GET /api/tasks -> renvoie toutes les tâches
app.get("/api/tasks", (req, res) => {
  res.json(tasks);
});

// POST /api/tasks -> reçoit { label }, crée { id, label, isDone:false }
app.post("/api/tasks", (req, res) => {
  const { label } = req.body;

  if (typeof label !== "string" || label.trim() === "") {
    return res.status(400).json({ message: "Le champ 'label' est requis." });
  }

  const task = {
    id: Date.now(),
    label: label.trim(),
    isDone: false,
  };

  tasks.unshift(task);
  res.status(201).json(task);
});

// PUT /api/tasks/:id -> inverse isDone
app.put("/api/tasks/:id", (req, res) => {
  const id = Number(req.params.id);
  const task = tasks.find((t) => t.id === id);

  if (!task) {
    return res.status(404).json({ message: "Tâche introuvable." });
  }

  task.isDone = !task.isDone;
  res.json(task);
});

// DELETE /api/tasks/:id -> supprime la tâche
app.delete("/api/tasks/:id", (req, res) => {
  const id = Number(req.params.id);
  const before = tasks.length;

  tasks = tasks.filter((t) => t.id !== id);

  if (tasks.length === before) {
    return res.status(404).json({ message: "Tâche introuvable." });
  }

  res.json({ message: "Tâche supprimée." });
});

app.listen(PORT, () => {
  console.log(`API Task Manager démarrée sur http://localhost:${PORT}`);
});
