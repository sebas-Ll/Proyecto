import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import libroRoutes from "./routes/librosRoutes.js";
import usuariosRoutes from "./routes/usuariosRoutes.js";
import prestamoSalaRoutes from "./routes/prestamoSalaRoutes.js";
import revisionSalaRoutes from "./routes/revisionSalaRoutes.js";
/*import panelRoutes from "./routes/panelRoutes.js";-------------------------------------------*/



dotenv.config();

const app = express();

// esto permite la comunicacion con el frontend
app.use(cors({
  origin: "http://localhost:5173",
}));

app.use(express.json());

// Rutas principales
app.use("/api/libros", libroRoutes);
app.use("/api/usuarios", usuariosRoutes);
app.use("/api/prestamosalas", prestamoSalaRoutes);
app.use("/api/revisionsalas", revisionSalaRoutes);
/*app.use("/api/panel", panelRoutes);------------------de momento no lo voy a tomar en cuenta esto*/


app.get("/", (req, res) => {
  res.send("API de Biblioteca en funcionamiento");
});

export default app;


