import { Usuario } from "../models/usuariosModel.js";

// Crear nuevo usuario
export const crearUsuario = async (req, res) => {
    try {
    const { nombre, rut, correo, telefono, direccion, tipo } = req.body;

    // Evitar usuarios duplicados
    const usuarioExistente = await Usuario.findOne({ correo });
    if (usuarioExistente) {
        return res.status(400).json({ mensaje: "El usuario ya está registrado" });
    }

    const nuevoUsuario = new Usuario({ nombre, rut, correo, telefono, direccion, tipo });
    await nuevoUsuario.save();

    res.status(201).json({ mensaje: "Usuario registrado con éxito", usuario: nuevoUsuario });
    } catch (error) {
    res.status(500).json({ mensaje: "Error al crear el usuario", error });
    }
};

// Obtiene todos los usuarios
export const obtenerUsuarios = async (req, res) => {
    try {
    const usuarios = await Usuario.find();
    res.status(200).json(usuarios);
    } catch (error) {
    res.status(500).json({ mensaje: "Error al obtener usuarios", error });
    }
};

// Busca usuarios por correo
export const obtenerUsuarioPorCorreo = async (req, res) => {
    try {
    const { correo } = req.params;
    const usuario = await Usuario.findOne({ correo });

    if (!usuario) {
        return res.status(404).json({ mensaje: "Usuario no encontrado" });
    }

    res.status(200).json(usuario);
    } catch (error) {
    res.status(500).json({ mensaje: "Error al buscar usuario", error });
    }
}; 


// Actualiza usuario por ID
export const actualizarUsuario = async (req, res) => {
    try {
        const { id } = req.params;
        const datosActualizados = req.body;

        const usuarioActualizado = await Usuario.findByIdAndUpdate(
            id,
            datosActualizados,
            { new: true } // Devuelve el documento actualizado
        );

        if (!usuarioActualizado) {
            return res.status(404).json({ mensaje: "Usuario no encontrado" });
        }

        res.status(200).json({ mensaje: "Usuario actualizado correctamente", usuario: usuarioActualizado });
    } catch (error) {
        res.status(500).json({ mensaje: "Error al actualizar usuario", error });
    }
};


// Elimina usuario por ID
export const eliminarUsuario = async (req, res) => {
    try {
    const { id } = req.params;
    const usuarioEliminado = await Usuario.findByIdAndDelete(id);

    if (!usuarioEliminado) {
        return res.status(404).json({ mensaje: "Usuario no encontrado" });
    }

    res.status(200).json({ mensaje: "Usuario eliminado correctamente" });
    } catch (error) {
    res.status(500).json({ mensaje: "Error al eliminar usuario", error });
    }
};
