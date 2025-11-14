// ==========================
// Unidad 5 - Punto 5.2
// Servidor API de tareas
// ==========================

import express from "express";
import cors from "cors";
import bodyParser from "body-parser";

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Datos en memoria
let tareas = [];

// Obtener todas las tareas
app.get("/api/tareas", (req, res) => {
  res.json(tareas);
});

// Agregar una tarea nueva
app.post("/api/tareas", (req, res) => {
  const { texto } = req.body;
  if (!texto) {
    return res.status(400).json({ error: "El campo 'texto' es obligatorio" });
  }
  const nueva = { id: Date.now(), texto, realizada: false };
  tareas.push(nueva);
  res.status(201).json(nueva);
});

const PORT = 3000;
app.listen(PORT, () =>
  console.log(`🚀 Servidor API escuchando en http://localhost:${PORT}`)
);
