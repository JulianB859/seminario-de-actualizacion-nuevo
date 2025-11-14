// ==========================
// Unidad 5 - Punto 5.6
// Servidor con tokens persistentes (cookies o headers)
// ==========================
import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import cookieParser from "cookie-parser";
import crypto from "crypto";

const app = express();
app.use(cors({ origin: "http://127.0.0.1:5500", credentials: true }));
app.use(bodyParser.json());
app.use(cookieParser());

// Usuarios registrados
const usuarios = [
  { username: "admin", password: "1234" },
  { username: "julian", password: "abcd" },
];

// Tareas
let tareas = [];

// Tokens activos
let tokensActivos = {};

function generarToken() {
  return crypto.randomBytes(16).toString("hex");
}

// --------------------------
// Login - genera token y lo guarda como cookie
// --------------------------
app.post("/api/login", (req, res) => {
  const { username, password } = req.body;
  const usuario = usuarios.find(
    (u) => u.username === username && u.password === password
  );
  if (!usuario) return res.status(403).json({ error: "Credenciales inválidas" });

  const token = generarToken();
  tokensActivos[token] = username;

  // Seteamos cookie que persiste el token
  res.cookie("token", token, {
    httpOnly: false,
    maxAge: 1000 * 60 * 5, // 5 minutos
  });

  res.json({ mensaje: "Login exitoso", token });
});

// --------------------------
// Middleware de autenticación
// --------------------------
function autenticar(req, res, next) {
  const token = req.headers["authorization"] || req.cookies.token;
  if (!token || !tokensActivos[token])
    return res.status(401).json({ error: "Token inválido o faltante" });
  req.usuario = tokensActivos[token];
  next();
}

// --------------------------
// Rutas protegidas
// --------------------------
app.get("/api/tareas", autenticar, (req, res) => {
  res.json(tareas);
});

app.post("/api/tareas", autenticar, (req, res) => {
  const { texto } = req.body;
  if (!texto) return res.status(400).json({ error: "Texto requerido" });
  const nueva = { id: Date.now(), texto, usuario: req.usuario, realizada: false };
  tareas.push(nueva);
  res.status(201).json(nueva);
});

// --------------------------
// Logout - elimina token y cookie
// --------------------------
app.post("/api/logout", autenticar, (req, res) => {
  const token = req.headers["authorization"] || req.cookies.token;
  delete tokensActivos[token];
  res.clearCookie("token");
  res.json({ mensaje: "Logout exitoso" });
});

const PORT = 3000;
app.listen(PORT, () =>
  console.log(`🚀 Servidor con token persistente en http://localhost:${PORT}`)
);
