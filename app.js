const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// Simulación de BD (temporal)
let tasks = [];
let id = 1;

// GET - obtener tareas
app.get("/tasks", (req, res) => {
  res.json(tasks);
});

// POST - crear tarea
app.post("/tasks", (req, res) => {
  const task = {
    id: id++,
    title: req.body.title,
    description: req.body.description || "",
    startTime: req.body.startTime || "",
    completed: false
  };
  tasks.push(task);
  res.json(task);
});

// PUT - actualizar tarea
app.put("/tasks/:id", (req, res) => {
  const task = tasks.find(t => t.id == req.params.id);
  if (!task) return res.status(404).json({ msg: "No existe" });

  task.title = req.body.title ?? task.title;
  task.description = req.body.description ?? task.description;
  task.startTime = req.body.startTime ?? task.startTime;
  task.completed = req.body.completed ?? task.completed;
  res.json(task);
});

// DELETE - eliminar tarea
app.delete("/tasks/:id", (req, res) => {
  tasks = tasks.filter(t => t.id != req.params.id);
  res.json({ msg: "Eliminada" });
});

app.listen(4000, () => {
  console.log("🚀 Backend corriendo en puerto 4000");
});
