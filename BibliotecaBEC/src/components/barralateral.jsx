import '../css/sidebar.css';

const Sidebar = ({ onMenuClick }) => {
    const handleLinkClick = (e, seccion) => {
        e.preventDefault();
        onMenuClick(seccion);
    };

    return (
    <aside className="sidebar">
        <div className="login-img">
            <img src="../src/assets/img/user-login.jpg" width="45px" alt="Usuario" />
        </div>

        <div className="sidebar-item">
            <a href="#" onClick={(e) => handleLinkClick(e, 'bienvenida')} id="inicioBtn">
                Inicio
            </a>
        </div>
        
        <div className="sidebar-item">
            <a href="#" onClick={(e) => handleLinkClick(e, 'tablero')} id="tableroLibrosBtn">
                Tablero
            </a>
        </div>
        
        <div className="sidebar-item">
            <a href="#" onClick={(e) => handleLinkClick(e, 'gestion-libros')} id="gestionLibrosBtn">
                Gestión de Libros
            </a>
        </div>

        <div className="sidebar-item">
            <a href="#" onClick={(e) => handleLinkClick(e, 'gestion-usuarios')} id="gestionUsuariosBtn">
                Gestión de Usuarios
            </a>
        </div>

        {/* ------------------------------- pensando en sacar esta seccion-----------------------------}
        <div className="sidebar-item">
            <a href="#" onClick={(e) => handleLinkClick(e, 'prestamos-vencidos')} id="revisarPrestamosVencidos">
                Revisar préstamos vencidos
            </a>
        </div>
        ----------------------------------------------------------------------------------------------*/}

        <div className="sidebar-item">
            <a href="#" onClick={(e) => handleLinkClick(e, 'solicitud-salas')} id="revisarPrestamosSalas">
                Prestamo Salas
            </a>
        </div>

        <div className="sidebar-item">
            <a href="#" onClick={(e) => handleLinkClick(e, 'revision-salas')} id="revisarPrestamosSalasPrueba">
                Revisar préstamos Salas 
            </a>
        </div>

        <div className="sidebar-item logout">
            <a href="#" onClick={(e) => handleLinkClick(e, 'bienvenida')} id="cerrarSesionBtn">
                Cerrar Sesión
            </a>
        </div>
    </aside>
    )
}

export default Sidebar;