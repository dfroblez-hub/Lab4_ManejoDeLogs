// Importar Morgan y el logger central
const morgan = require("morgan");
const logger = require("./index.js");

// Stream: Morgan entrega cada línea aquí y se reenvía a Winston con el nivel http
const stream = {
  write: (mensaje) => logger.http(mensaje.trim()),
};

// Middleware con el formato método, URL, código de estado y tiempo de respuesta
const morganMiddleware = morgan(":method :url :status - :response-time ms", {
  stream,
});

module.exports = morganMiddleware;
