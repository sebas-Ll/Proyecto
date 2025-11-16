import { Router } from "express";
import { crearLibro, obtenerLibros, obtenerLibroPorTitulo, actualizarLibro, eliminarLibro } from "../controllers/librosController.js";

const router = Router(); 

router.post("/admin", crearLibro);             
router.get("/admin", obtenerLibros);            
router.get("/admin/:titulo", obtenerLibroPorTitulo);
router.put("/admin/:id", actualizarLibro);
router.delete("/admin/:id", eliminarLibro);     

export default router; 
