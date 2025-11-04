const { Task, tasks } = require("../models/taskModel");

// Ajouter une tâche
exports.addTask = (req, res) => {
  const { title } = req.body;
  if (!title) return res.status(400).json({ message: "Le titre est requis." });

  const newTask = new Task(title);
  tasks.push(newTask);
  res.status(201).json(newTask);
};

// Lister toutes les tâches
exports.getTasks = (req, res) => {
  res.status(200).json(tasks);
};

// Supprimer une tâche
exports.deleteTask = (req, res) => {
  const { id } = req.params;
  const index = tasks.findIndex((t) => t.id === parseInt(id));

  if (index === -1) {
    return res.status(404).json({ message: "Tâche introuvable." });
  }

  const deleted = tasks.splice(index, 1);
  res.status(200).json({ message: "Tâche supprimée.", deleted });
};
