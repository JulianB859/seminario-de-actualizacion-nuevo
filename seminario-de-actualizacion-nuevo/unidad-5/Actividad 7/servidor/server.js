// ==========================
// Unidad 5 - Punto 5.7
// Servidor API con autenticación
// ==========================

import express from "express";
import cors from "cors";
import bodyParser from "body-parser";

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Datos simulados
let tareas = [];
const usuarios = [{ usuario: "admin", clave: "1234" }];
let tokensActivos = new Set();

// --- LOGIN ---
app.post("/api/login", (req, res) => {
  const { usuario, clave } = req.body;
  const valido = usuarios.find(
    (u) => u.usuario === usuario && u.clave === clave
  );

  if (!valido) return res.status(401).json({ error: "Credenciales inválidas" });

  const token = `token-${Date.now()}`;
  tokensActivos.add(token);
  res.json({ token });
});

// --- MIDDLEWARE ---
function verificarToken(req, res, next) {
  const token = req.headers["authorization"];
  if (!token || !tokensActivos.has(token)) {
    return res.status(403).json({ error: "Acceso no autorizado" });
  }
  next();
}

// --- ENDPOINTS PROTEGIDOS ---
app.get("/api/tareas", verificarToken, (req, res) => {
  res.json(tareas);
});

app.post("/api/tareas", verificarToken, (req, res) => {
  const { texto } = req.body;
  if (!texto) return res.status(400).json({ error: "Texto requerido" });
  const nueva = { id: Date.now(), texto, realizada: false };
  tareas.push(nueva);
  res.status(201).json(nueva);
});

const PORT = 3000;
app.listen(PORT, () =>
  console.log(`🚀 Servidor autenticado en http://localhost:${PORT}`)
);
