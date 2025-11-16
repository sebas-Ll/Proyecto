import { PrestamoSala } from "../models/prestamoSalaModel.js";

// Crea una nueva solicitud de sala
export const crearPrestamoSala = async (req, res) => {
    try {
    const nuevaSolicitud = new PrestamoSala(req.body);
    await nuevaSolicitud.save();
    res.status(201).json(nuevaSolicitud);
    } catch (error) {
    res.status(500).json({ mensaje: "Error al crear la solicitud", error });
    }
};  

// Obtiene todas las solicitudes
export const obtenerPrestamosSala = async (req, res) => {
    try {
    const solicitudes = await PrestamoSala.find();
    res.status(200).json(solicitudes);
    } catch (error) {
    res.status(500).json({ mensaje: "Error al obtener las solicitudes", error });
    }
};

// Obtiene solicitudes por correo (para ver solo las del usuario)
export const obtenerSolicitudesPorCorreo = async (req, res) => {
    try {
    const { email } = req.params;
    const solicitudes = await PrestamoSala.find({ email });
    if (solicitudes.length === 0) {
        return res.status(404).json({ mensaje: "No se encontraron solicitudes para este correo" });
    }
    res.status(200).json(solicitudes);
    } catch (error) {
    res.status(500).json({ mensaje: "Error al buscar solicitudes", error });
    }
};

// Actualiza estado (pendiente -> aprobado/rechazado)
export const actualizarEstadoPrestamo = async (req, res) => {
    try {
    const { id } = req.params;
    const { estado } = req.body;

    const actualizado = await PrestamoSala.findByIdAndUpdate(
        id,
        { estado },
        { new: true }
    );

    if (!actualizado) {
        return res.status(404).json({ mensaje: "Solicitud no encontrada" });
    }

    res.status(200).json(actualizado);
    } catch (error) {
    res.status(500).json({ mensaje: "Error al actualizar el estado", error });
    }
};

// Elimina solicitud
export const eliminarPrestamoSala = async (req, res) => {
    try {
    const eliminado = await PrestamoSala.findByIdAndDelete(req.params.id);
    if (!eliminado) {
        return res.status(404).json({ mensaje: "Solicitud no encontrada" });
    }
    res.status(200).json({ mensaje: "Solicitud eliminada correctamente" });
    } catch (error) {
    res.status(500).json({ mensaje: "Error al eliminar la solicitud", error });
    }
};
