import { useEffect, useState } from "react"; 
import '../css/tablero.css';

const Tablero = () => {
  // Estados para las estadísticas
    const [cantidadLibros, setCantidadLibros] = useState(0);
    const [librosPrestados, setLibrosPrestados] = useState(0); // aún no implementado en backend
    const [usuariosRegistrados, setUsuariosRegistrados] = useState(0);
    const [salasPrestadas, setSalasPrestadas] = useState(0);

    useEffect(() => {
    fetch("http://localhost:4000/api/panel/estadisticas")
        .then((res) => res.json())
        .then((data) => {
        setCantidadLibros(data.totalLibros);
        setUsuariosRegistrados(data.usuariosRegistrados);
        setSalasPrestadas(data.salasPrestadas);

    
        setLibrosPrestados(0);
        })
        .catch((error) =>
        console.error("Error al obtener datos del panel:", error)
        );
    }, []);

    return (
    <div className="tablero-container">
        <h1 className="titulo-tablero">Panel de Control del Administrador</h1>
        <p className="subtitulo-tablero">
        Tablero con resumen de acciones
        </p>

        <div className="estadisticas-grid">
        <div className="card-estadistica">
            <h2>Total de Libros</h2>
            <p className="numero">{cantidadLibros}</p>
        </div>

        <div className="card-estadistica">
            <h2>Libros Prestados</h2>
            <p className="numero">{librosPrestados}</p>
        </div>

        <div className="card-estadistica">
            <h2>Usuarios Registrados</h2>
            <p className="numero">{usuariosRegistrados}</p>
        </div>

        <div className="card-estadistica">
            <h2>Salas Prestadas</h2>
            <p className="numero">{salasPrestadas}</p>
        </div>
        </div>

        <div className="nota-info">
        <p>
          * Los datos se actualizan automáticamente desde MongoDB cada vez que se recarga esta página.
        </p>
        </div>
    </div>
    );
};

export default Tablero;

