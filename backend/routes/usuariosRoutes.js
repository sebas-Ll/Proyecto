import { Router } from "express";
import {
    crearUsuario,
    obtenerUsuarios,
    obtenerUsuarioPorCorreo,
    actualizarUsuario,
    eliminarUsuario,
} from "../controllers/usuariosController.js";

const router = Router();

router.post("/admin", crearUsuario);               
router.get("/admin", obtenerUsuarios);               
router.get("/admin/:correo", obtenerUsuarioPorCorreo); 
router.put("/admin/:id", actualizarUsuario);
router.delete("/admin/:id", eliminarUsuario);         

export default router;
