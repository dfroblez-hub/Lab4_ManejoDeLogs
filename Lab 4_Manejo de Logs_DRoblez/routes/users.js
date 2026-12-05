// Importar Express y el logger central
const express = require("express");
const logger = require("../logger");

const router = express.Router();

// Registros de ejemplo
const usuarios = [
  { id: 1, nombre: "Diego" },
  { id: 2, nombre: "Andrea" },
];

// GET /users -> Lista todos los usuarios y registra un log level info
router.get("/", (req, res) => {
  logger.info("Consulta de la lista de usuarios");
  res.json(usuarios);
});

// GET /users/:id -> Consulta un usuario y registra logs debug, warn o error según el caso
router.get("/:id", (req, res) => {
  const id = req.params.id;
  logger.debug(`Consulta de usuario con ID: ${id}`);

  // warn -> El ID no es un número entero positivo
  if (!/^\d+$/.test(id)) {
    logger.warn(`ID inválido recibido: ${id}`);
    return res.status(400).json({ msg: "ID inválido" });
  }

  // error -> El ID 99 simula un fallo interno
  if (id === "99") {
    logger.error("Error simulado al consultar el usuario con ID 99");
    throw new Error("Fallo simulado en la consulta del usuario 99");
  }

  const usuario = usuarios.find((u) => u.id === Number(id));
  if (!usuario) {
    logger.warn(`Usuario no encontrado con ID: ${id}`);
    return res.status(404).json({ msg: "Usuario no encontrado" });
  }

  res.json(usuario);
});

module.exports = router;
