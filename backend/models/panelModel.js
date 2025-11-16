/*no tomar en cuenta ya que no es muy relevante este panel y tampoco me esta funcionando*/
import Libro from "./librosModel.js";
import { Usuario } from "./usuariosModel.js";
import { PrestamoSala } from "./prestamoSalaModel.js"
export const obtenerEstadisticas = async () => {
    const totalLibros = await Libro.countDocuments();
    const usuariosRegistrados = await Usuario.countDocuments();
    const salasPrestadas = await PrestamoSala.countDocuments({ estado: "aprobado" });

    return {
    totalLibros,
    usuariosRegistrados,
    salasPrestadas,
    };
};
