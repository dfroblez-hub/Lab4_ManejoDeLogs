// Prueba de Morgan: Servidor mínimo que solo registra peticiones HTTP
const express = require("express");
const morganMiddleware = require("../logger/morganMiddleware.js");

const app = express();
app.use(morganMiddleware);

app.get("/", (req, res) => {
  res.send("Prueba de log HTTP");
});

app.listen(4000, () => {
  console.log("Servidor de prueba en http://localhost:4000");
});
