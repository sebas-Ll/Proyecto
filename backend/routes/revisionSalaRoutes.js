// routes/revisionSalaRoutes.js
import { Router } from "express";
import {
    obtenerSolicitudes,
    filtrarSolicitudes,
    cambiarEstado,
} from "../controllers/revisionSalaController.js";

const router = Router();

router.get("/admin", obtenerSolicitudes);

router.get("/admin/filtrar", filtrarSolicitudes);

router.put("/admin/:id/estado", cambiarEstado);

export default router;
