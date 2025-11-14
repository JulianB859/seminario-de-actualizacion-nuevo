// ==========================
// Unidad 5 - Punto 5.4
// Servidor con autenticación básica
// ==========================
import express from "express";
import cors from "cors";
import bodyParser from "body-parser";

const app = express();
app.use(cors({ origin: "http://127.0.0.1:5500", credentials: true }));
app.use(bodyParser.json());

// Usuarios registrados (en memoria)
const usuarios = [
  { username: "admin", password: "1234" },
  { username: "julian", password: "abcd" },
];

// Tareas (en memoria)
let tareas = [];

// Usuario actual logueado
let usuarioActual = null;

// --------------------------
// Endpoint de Login
// --------------------------
app.post("/api/login", (req, res) => {
  const { username, password } = req.body;
  const usuario = usuarios.find(
    (u) => u.username === username && u.password === password
  );

  if (!usuario) {
    return res.status(403).json({ error: "Credenciales inválidas" });
  }

  usuarioActual = usuario.username;
  res.json({ mensaje: "Login exitoso", usuario: usuarioActual });
});

// --------------------------
// Obtener tareas (solo si hay usuario logueado)
// --------------------------
app.get("/api/tareas", (req, res) => {
  if (!usuarioActual)
    return res.status(401).json({ error: "Usuario no autenticado" });
  res.json(tareas);
});

// --------------------------
// Agregar tarea (solo si hay usuario logueado)
// --------------------------
app.post("/api/tareas", (req, res) => {
  if (!usuarioActual)
    return res.status(401).json({ error: "Usuario no autenticado" });

  const { texto } = req.body;
  if (!texto) return res.status(400).json({ error: "Texto requerido" });
  const nueva = { id: Date.now(), texto, realizada: false };
  tareas.push(nueva);
  res.status(201).json(nueva);
});

// --------------------------
// Logout
// --------------------------
app.post("/api/logout", (req, res) => {
  usuarioActual = null;
  res.json({ mensaje: "Logout exitoso" });
});

const PORT = 3000;
app.listen(PORT, () =>
  console.log(`🚀 Servidor con autenticación en http://localhost:${PORT}`)
);
