// Prueba del logger: Escribe un mensaje de cada nivel
const logger = require("../logger");

logger.error("Mensaje de prueba error");
logger.warn("Mensaje de prueba warn");
logger.info("Mensaje de prueba info");
logger.http("Mensaje de prueba http");
logger.verbose("Mensaje de prueba verbose");
logger.debug("Mensaje de prueba debug");
logger.silly("Mensaje de prueba silly");
