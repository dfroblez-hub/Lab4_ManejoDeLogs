// Importar Express, path y las funciones de lectura de logs
const express = require("express");
const path = require("path");
const logger = require("../logger");
const { archivoMasReciente, resumirLogs } = require("../utils/logReader.js");

const router = express.Router();

// GET /logs/resumen -> Endpoint que cuenta las entradas por nivel del archivo de log más reciente
router.get("/resumen", (req, res) => {
  const ruta = archivoMasReciente();
  if (!ruta) {
    logger.warn("Resumen solicitado sin archivos de log disponibles");
    return res.status(404).json({ msg: "No hay archivos de log" });
  }

  logger.info(`Resumen de logs generado desde ${path.basename(ruta)}`);
  res.json(resumirLogs(ruta));
});

module.exports = router;
