# Manejo de logs con Winston y Morgan

API en Express que registra sus eventos con Winston, guarda los logs en archivos con rotación diaria y permite consultar un resumen por nivel.
Laboratorio 4 de Aplicaciones Distribuidas (ESPE, NRC 37869).

## Tecnologías

Node.js, Express, Winston, winston-daily-rotate-file y Morgan.

## Requisitos

- Node.js 20 o superior

## Instalación

```bash
npm install
```

## Ejecución

```bash
npm start
```

El servidor queda disponible en `http://localhost:3000`. Los logs se muestran en la consola y se guardan en la carpeta `logs/`, que se crea sola al iniciar.

## Rutas

| Método | Ruta            | Respuesta                           | Logs que genera   |
| ------ | --------------- | ----------------------------------- | ----------------- |
| GET    | `/`             | 200                                 | info              |
| GET    | `/users`        | 200, lista de usuarios              | info              |
| GET    | `/users/:id`    | 200 si existe, 404 si no existe     | debug y warn      |
| GET    | `/users/abc`    | 400, ID inválido                    | debug y warn      |
| GET    | `/users/99`     | 500, error simulado                 | debug y dos error |
| GET    | `/logs/resumen` | 200, cantidad de entradas por nivel | info              |
| GET    | cualquier otra  | 404, ruta no encontrada             | warn              |

Además, Morgan registra cada petición con el nivel `http`.

## Archivos de log

| Archivo                           | Contenido                                                                                     |
| --------------------------------- | --------------------------------------------------------------------------------------------- |
| `logs/application-AAAA-MM-DD.log` | Todos los niveles, un archivo por día. Se comprime al cambiar de día y se borra a los 10 días |
| `logs/errors.log`                 | Solo los mensajes de nivel `error`                                                            |

## Scripts de prueba y análisis

```bash
node temp/testLogger.js    # escribe un mensaje de cada nivel
node temp/testServer.js    # servidor mínimo en el puerto 4000 para probar Morgan
npm run logs               # resume por nivel el log más reciente
```

## Estructura

```text
logger/       Logger de Winston y middleware de Morgan
routes/       Rutas de usuarios y resumen de logs
utils/        Lectura y análisis de logs
temp/         Scripts de prueba
app.js        Servidor Express, manejo de 404 y de errores
```

## Autor

Diego Roblez Espinoza
