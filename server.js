import express from "express";
import bodyParser from "body-parser";
import dotenv from "dotenv";
import sifenRoute from "./src/routes/sifen.route.js";
import sqlRoute from './src/routes/sql.route.js'

dotenv.config();
const app = express();
const PORT = process.env.PORT || 3005;

// Para que mi api pueda utilizar json en mis bodys
app.use(bodyParser.json());

// Endpoint para consultar el Ruc
app.use("/api/sifen", sifenRoute);

app.use('/api/sql', sqlRoute)

// Iniciar servidor
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Servidor corriendo en el puerto ${PORT}`);
});