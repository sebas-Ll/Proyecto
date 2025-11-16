/* no tomar en cuenta esta parte ya que esta demas este tablero*/

import { Router } from "express";
import { obtenerEstadisticasPanel } from "../controllers/panelController.js";

const router = Router();


router.get("/estadisticas", obtenerEstadisticasPanel);

export default router;

