// Importar los módulos de Node para archivos y rutas
const fs = require("fs");
const path = require("path");

// Carpeta de logs (utils/) está un nivel abajo de la raíz del proyecto
const logDir = path.join(__dirname, "..", "logs");

// Devuelve la ruta del archivo application-*.log más reciente, o null si no hay ninguno
function archivoMasReciente() {
  if (!fs.existsSync(logDir)) return null;

  const archivos = fs
    .readdirSync(logDir)
    .filter(
      (nombre) => nombre.startsWith("application-") && nombre.endsWith(".log"),
    )
    .map((nombre) => {
      const ruta = path.join(logDir, nombre);
      return { ruta, modificado: fs.statSync(ruta).mtimeMs };
    })
    .sort((a, b) => b.modificado - a.modificado);
  return archivos.length > 0 ? archivos[0].ruta : null;
}

// Cuenta cuántas líneas hay de cada nivel (ERROR, WARN, INFO, HTTP, ...) en un archivo de log
function resumirLogs(rutaArchivo) {
  const contenido = fs.readFileSync(rutaArchivo, "utf-8");
  const lineas = contenido.split("\n");

  return lineas.reduce((resumen, linea) => {
    const coincidencia = linea.match(/\[([A-Z]+)\]/); // Busca el nivel entre corchetes
    if (coincidencia) {
      const nivel = coincidencia[1];
      resumen[nivel] = (resumen[nivel] || 0) + 1;
    }
    return resumen;
  }, {});
}

// Lee el log más reciente y muestra el resumen como tabla en consola
function leerLogs() {
  const ruta = archivoMasReciente();
  if (!ruta) {
    console.log("No se encontró ningún archivo de logs en la carpeta logs/.");
    return;
  }

  console.log(`Archivo analizado: ${path.basename(ruta)}`);
  const resumen = resumirLogs(ruta);
  console.table(
    Object.entries(resumen).map(([nivel, cantidad]) => ({
      Nivel: nivel,
      Cantidad: cantidad,
    })),
  );
}

// Solo se ejecuta al correr "node utils/logReader.js", no cuando otro archivo lo importa
if (require.main === module) {
  leerLogs();
}

module.exports = { archivoMasReciente, resumirLogs };
