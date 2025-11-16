import Libro from "../models/librosModel.js";

// Crea un nuevo libro
export const crearLibro = async (req, res) => {
    try {
    const { titulo, autor, año, genero, formato, cantidad, descripcion } = req.body;

    const nuevoLibro = new Libro({
        titulo,
        autor,
        año,
        genero,
        formato,
        cantidad,
        descripcion
    });

    await nuevoLibro.save();
    res.status(201).json({ mensaje: "Libro guardado correctamente", libro: nuevoLibro });
    } catch (error) {
    res.status(500).json({ mensaje: "Error al guardar libro", error });
    }
};

// obtiene libros
export const obtenerLibros = async (req, res) => {
    try {
    const libros = await Libro.find();
    res.json(libros);
    } catch (error) {
    res.status(500).json({ mensaje: "Error al obtener los libros", error });
    }
};

// Busca libro por titulo (coincidencia exacta)
export const obtenerLibroPorTitulo = async (req, res) => {
    try {
    const titulo = req.params.titulo;
    const libro = await Libro.findOne({ titulo: { $regex: new RegExp(titulo, "i") } });

    if (!libro) return res.status(404).json({ mensaje: "Libro no encontrado" });

    res.json(libro);
    } catch (error) {
    res.status(500).json({ mensaje: "Error al buscar libro", error });
    }
};



// Actualiza libro
export const actualizarLibro = async (req, res) => {
    try {
    const { id } = req.params;
    const datosActualizados = req.body;

    const libroActualizado = await Libro.findByIdAndUpdate(id, datosActualizados, { new: true });

    if (!libroActualizado) return res.status(404).json({ mensaje: "Libro no encontrado" });

    res.json({ mensaje: "Libro actualizado correctamente", libro: libroActualizado });
    } catch (error) {
    res.status(500).json({ mensaje: "Error al actualizar libro", error });
    }
};


// Elimina libro
export const eliminarLibro = async (req, res) => {
    try {
    const { id } = req.params;
    const eliminado = await Libro.findByIdAndDelete(id);
    if (!eliminado) return res.status(404).json({ mensaje: "Libro no encontrado" });
    res.json({ mensaje: "Libro eliminado correctamente" });
    } catch (error) {
    res.status(500).json({ mensaje: "Error al eliminar libro", error });
    }
};
