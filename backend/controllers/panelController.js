/*------no tomar en cuenta esto-----*/

import Libro from "../models/librosModel.js";
import { Usuario } from "../models/usuarioModel.js";
import { PrestamoSala } from "../models/prestamoSalaModel.js";

export const obtenerEstadisticasPanel = async (req, res) => {
    try {
    const totalLibros = await Libro.countDocuments();
    const usuariosRegistrados = await Usuario.countDocuments();
    const salasPrestadas = await PrestamoSala.countDocuments({ estado: "aprobado" });

    res.json({
        totalLibros,
        usuariosRegistrados,
        salasPrestadas
    });
    } catch (error) {
    res.status(500).json({ mensaje: "Error al obtener estadísticas" });
    }
};

