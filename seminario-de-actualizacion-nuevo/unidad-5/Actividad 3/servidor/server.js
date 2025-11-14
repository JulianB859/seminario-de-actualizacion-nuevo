import express from "express";
import cors from "cors";
import bodyParser from "body-parser";

const app = express();
app.use(cors());
app.use(bodyParser.json());

let tareas = [];

app.get("/api/tareas", (req, res) => res.json(tareas));

app.post("/api/tareas", (req, res) => {
  const { texto } = req.body;
  if (!texto) return res.status(400).json({ error: "Texto requerido" });
  const nueva = { id: Date.now(), texto, realizada: false };
  tareas.push(nueva);
  res.status(201).json(nueva);
});

const PORT = 3000;
app.listen(PORT, () =>
  console.log(`🚀 Servidor API escuchando en http://localhost:${PORT}`)
);
