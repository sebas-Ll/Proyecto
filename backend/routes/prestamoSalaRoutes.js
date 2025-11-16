import { Router } from "express";
import { 
  crearPrestamoSala,
  obtenerPrestamosSala,
  obtenerSolicitudesPorCorreo,
  actualizarEstadoPrestamo,
  eliminarPrestamoSala
} from "../controllers/prestamoSalaController.js";

const router = Router();

router.post("/admin", crearPrestamoSala);

router.get("/admin", obtenerPrestamosSala);

router.get("/admin/correo/:email", obtenerSolicitudesPorCorreo);

router.put("/admin/:id", actualizarEstadoPrestamo);

router.delete("/admin/:id", eliminarPrestamoSala);

export default router;



