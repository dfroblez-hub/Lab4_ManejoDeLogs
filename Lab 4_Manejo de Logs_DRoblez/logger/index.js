// Importar los módulos necesarios
const { createLogger, format, transports } = require("winston");
require("winston-daily-rotate-file"); // Agrega transports.DailyRotateFile a Winston
const path = require("path");

// Carpeta donde se guardan los logs (logs/)
const logDir = path.join(__dirname, "..", "logs");

// Transporte con rotación diaria:
// - Un archivo por día
// - Comprimido
// - Con límite de tamaño y antigüedad
const DailyRotateTransport = new transports.DailyRotateFile({
  filename: "application-%DATE%.log", // %DATE% se reemplaza por la fecha del día
  datePattern: "YYYY-MM-DD", // Formato de la fecha en el nombre del archivo
  dirname: logDir, // Carpeta de destino
  zippedArchive: true, // Comprime en .gz los archivos de días anteriores
  maxSize: "20m", // Si un archivo pasa de 20MB, se abre otro el mismo día
  maxFiles: "10d", // Borra los archivos con más de 10 días
});

// Logger central de la aplicación
const logger = createLogger({
  level: "debug", // Registra debug y todos los niveles más graves
  format: format.combine(
    format.timestamp({ format: "YYYY-MM-DD HH:mm:ss" }), // Fecha y hora local
    format.printf(
      ({ timestamp, level, message }) =>
        `${timestamp} [${level.toUpperCase()}]: ${message}`,
    ),
  ),
  transports: [
    new transports.Console(), // Muestra los logs en la terminal
    DailyRotateTransport, // Guarda todos los logs en aplication-AAAA-MM-DD.log
    new transports.File({
      filename: path.join(logDir, "errors.log"), // Guarda solo los errores
      level: "error",
    }),
  ],
});

module.exports = logger;
