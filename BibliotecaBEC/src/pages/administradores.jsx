import { useState } from 'react';
import '../css/Administradores.css';
import Header from '../components/header';
import Sidebar from '../components/barralateral';
import Footer from '../components/Footer';
import Tablero from '../components/tablero';

import FichaRegistroUsuarios from '../components/gestion-usuarios';
import GestionLibros from '../components/gestion-libros';
import SolicitudSalaLectura from '../components/prestamo-salas';
import RevisionSolicitudesSalas from '../components/revision-salas';

const Administradores = () => {
  const [seccionActiva, setSeccionActiva] = useState('bienvenida');

  const handleMenuClick = (seccion) => {
    setSeccionActiva(seccion);
  };

  return (
    <div className="App">
      <Header />

      <main>
        <Sidebar onMenuClick={handleMenuClick} />
        
        <section>
            {/* Mensaje de bienvenida */}
            <div 
              className="mensaje-bienvenida" 
              style={{ display: seccionActiva === 'bienvenida' ? 'flex' : 'none' }}
            >
                <h1>¡Bienvenido a la Biblioteca Administrador!</h1>
                <p>Selecciona una opción del menú para comenzar.</p>
            </div>

            {/* Tablero */}   
            <div style={{ display: seccionActiva === 'tablero' ? 'block' : 'none' }}>
                <Tablero />
            </div>


            {/* Gestión de Libros */}
            <div style={{ display: seccionActiva === 'gestion-libros' ? 'block' : 'none' }}>
                <GestionLibros />
            </div>

            {/* Gestión de Usuarios  */}
            <div style={{ display: seccionActiva === 'gestion-usuarios' ? 'block' : 'none' }}>
                <FichaRegistroUsuarios />
            </div>

            {/* Préstamos vencidos - Salas */}
            <div style={{ display: seccionActiva === 'solicitud-salas' ? 'block' : 'none' }}>
                <SolicitudSalaLectura  />
            </div>

            {/* Préstamos vencidos - Salas--prueba */}
            <div style={{ display: seccionActiva === 'revision-salas' ? 'block' : 'none' }}>
                <RevisionSolicitudesSalas  />
            </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}

export default Administradores