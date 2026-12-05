// Importar Express, el logger, middleware de Morgan y las rutas
const express = require("express");
const logger = require("./logger");
const morganMiddleware = require("./logger/morganMiddleware.js");
const userRoutes = require("./routes/users.js");
const logRoutes = require("./routes/logs.js");

const app = express();
const PORT = 3000;

// Middlewares globales
app.use(morganMiddleware); // Registra cada petición HTTP en los logs
app.use(express.json()); // Convierte el cuerpo JSON de las peticiones en req.body

// Ruta base
app.get("/", (req, res) => {
  logger.info("Ruta raíz accedida");
  res.send("Bienvenido al sistema de logs");
});

// Rutas modulares
app.use("/users", userRoutes);
app.use("/logs", logRoutes);

// 404 -> Ninguna ruta anterior respondió
app.use((req, res) => {
  logger.warn(`404 - Ruta no encontrada: ${req.method} ${req.originalUrl}`);
  res.status(404).json({ msg: "Ruta no encontrada" });
});

// Manejador global de errores
app.use((err, req, res, next) => {
  const status = err.status || 500; // Express pone 400 si el JSON del cuerpo está mal escrito
  logger.error(
    `Error no controlado en ${req.method} ${req.originalUrl}: ${err.message}`,
  );
  res.status(status).json({
    msg: status === 500 ? "Error interno del servidor" : "Petición inválida",
  });
});

// Levantar el servidor
app.listen(PORT, () => {
  logger.info(`Servidor iniciado en http://localhost:${PORT}`);
});
