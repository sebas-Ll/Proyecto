import { RevisionSala } from "../models/revisionSalaModel.js";

// Obtiene todas las solicitudes
export const obtenerSolicitudes = async (req, res) => {
    try {
    const solicitudes = await RevisionSala.find();
    res.json(solicitudes);
    } catch (error) {
    res.status(500).json({ message: "Error al obtener las solicitudes", error });
    }
};

// Filtra solicitudes por sala o estado
export const filtrarSolicitudes = async (req, res) => {
    try {
    const { sala, estado } = req.query; 
    const filtro = {};

    if (sala && sala !== "todas") filtro.sala = sala;
    if (estado && estado !== "todas") filtro.estado = estado;

    const solicitudes = await RevisionSala.find(filtro);
    res.json(solicitudes);
    } catch (error) {
    res.status(500).json({ message: "Error al filtrar solicitudes", error });
    }
};

// Cambia el estado de una solicitud (aprobar, rechazar, pendiente)
export const cambiarEstado = async (req, res) => {
    try {
    const { id } = req.params;
    const { nuevoEstado } = req.body;

    if (!["pendiente", "aprobada", "rechazada"].includes(nuevoEstado)) {
        return res.status(400).json({ message: "Estado no válido" });
    }

    const solicitud = await RevisionSala.findByIdAndUpdate(
        id,
        { estado: nuevoEstado },
        { new: true }
    );

    if (!solicitud) {
        return res.status(404).json({ message: "Solicitud no encontrada" });
    }

    res.json({ message: "Estado actualizado correctamente", solicitud });
    } catch (error) {
    res.status(500).json({ message: "Error al actualizar el estado", error });
    }
};
