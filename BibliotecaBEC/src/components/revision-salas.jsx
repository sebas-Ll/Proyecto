import { useState, useEffect } from 'react';
import '../css/revision-salas.css';

const RevisionSolicitudesSalas = () => {
  const [solicitudes, setSolicitudes] = useState([]);
  const [filtroSala, setFiltroSala] = useState('todas');
  const [filtroEstado, setFiltroEstado] = useState('todas');


  // Carga solicitudes desde el backend
  useEffect(() => {
    const fetchSolicitudes = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/revision-salas');
        if (!res.ok) throw new Error('Error al obtener datos del servidor');
        const data = await res.json();
        setSolicitudes(data);
      } catch (error) {
        console.error('Error al cargar solicitudes:', error);
        // setSolicitudes(datosEjemplo); // ← Descomenta esta línea si deseas usar los datos de ejemplo en caso de fallo
      }
    };
    fetchSolicitudes();
  }, []);

  // Cambia estado de una solicitud (PUT al backend)
  const cambiarEstadoSolicitud = async (id, nuevoEstado) => {
    try {
      const res = await fetch(`http://localhost:5000/api/revision-salas/${id}/estado`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nuevoEstado }),
      });

      if (!res.ok) throw new Error('Error al actualizar el estado');
      const data = await res.json();

      // Actualiza estado localmente sin recargar todo
      setSolicitudes((prev) =>
        prev.map((sol) =>
          sol._id === id ? { ...sol, estado: data.solicitud.estado } : sol
        )
      );
    } catch (error) {
      console.error('Error al cambiar estado:', error);
    }
  };

  // Filtra solicitudes segun sala y estado
  const solicitudesFiltradas = solicitudes.filter((solicitud) => {
    const coincideSala = filtroSala === 'todas' || solicitud.sala === filtroSala;
    const coincideEstado = filtroEstado === 'todas' || solicitud.estado === filtroEstado;
    return coincideSala && coincideEstado;
  });

  // apartado estadisticas
  const totalSolicitudes = solicitudes.length;
  const solicitudesPendientes = solicitudes.filter((s) => s.estado === 'pendiente').length;
  const solicitudesAprobadas = solicitudes.filter((s) => s.estado === 'aprobada').length;

  // Renderizado principal
  return (
    <div className="revision-salas">
      <header className="encabezado-revision">
        <h1>Revisión de Solicitudes de Salas</h1>
      </header>

      {/* --Panel de estadísticas --*/}
      <div className="panel-estadisticas">
        <div className="tarjeta-estadistica">
          <div className="numero-estadistica">{totalSolicitudes}</div>
          <div className="texto-estadistica">Total Solicitudes</div>
        </div>
        <div className="tarjeta-estadistica pendientes">
          <div className="numero-estadistica">{solicitudesPendientes}</div>
          <div className="texto-estadistica">Pendientes</div>
        </div>
        <div className="tarjeta-estadistica aprobadas">
          <div className="numero-estadistica">{solicitudesAprobadas}</div>
          <div className="texto-estadistica">Aprobadas</div>
        </div>
      </div>

      {/* ------Filtros---- */}
      <div className="filtros-revision">
        <div className="grupo-filtro">
          <label>Filtrar por Sala:</label>
          <select
            value={filtroSala}
            onChange={(e) => setFiltroSala(e.target.value)}
            className="selector-filtro"
          >
            <option value="todas">Todas las Salas</option>
            <option value="Sala Individual 1">Sala Individual 1</option>
            <option value="Sala Individual 2">Sala Individual 2</option>
            <option value="Sala Grupal">Sala Grupal</option>
            <option value="Sala Silenciosa">Sala Silenciosa</option>
          </select>
        </div>

        <div className="grupo-filtro">
          <label>Filtrar por Estado:</label>
          <select
            value={filtroEstado}
            onChange={(e) => setFiltroEstado(e.target.value)}
            className="selector-filtro"
          >
            <option value="todas">Todos los Estados</option>
            <option value="pendiente">Pendiente</option>
            <option value="aprobada">Aprobada</option>
            <option value="rechazada">Rechazada</option>
          </select>
        </div>
      </div>

      {/* ------Lista de solicitudes -------*/}
      <div className="lista-solicitudes">
        <h3>Solicitudes de Salas</h3>

        {solicitudesFiltradas.length === 0 ? (
          <div className="sin-resultados">
            No hay solicitudes que coincidan con los filtros seleccionados
          </div>
        ) : (
          solicitudesFiltradas.map((solicitud) => (
            <div key={solicitud._id} className={`tarjeta-solicitud ${solicitud.estado}`}>
              <div className="informacion-solicitud">
                <div className="encabezado-solicitud">
                  <h4>{solicitud.nombre}</h4>
                  <span className={`badge-estado ${solicitud.estado}`}>
                    {solicitud.estado}
                  </span>
                </div>

                <div className="detalles-solicitud">
                  <div className="fila-detalle">
                    <span className="etiqueta">RUT:</span>
                    <span className="valor">{solicitud.rut}</span>
                  </div>
                  <div className="fila-detalle">
                    <span className="etiqueta">Email:</span>
                    <span className="valor">{solicitud.email}</span>
                  </div>
                  <div className="fila-detalle">
                    <span className="etiqueta">Sala:</span>
                    <span className="valor">{solicitud.sala}</span>
                  </div>
                  <div className="fila-detalle">
                    <span className="etiqueta">Fecha:</span>
                    <span className="valor">
                      {solicitud.fecha} a las {solicitud.hora}
                    </span>
                  </div>
                  <div className="fila-detalle">
                    <span className="etiqueta">Personas:</span>
                    <span className="valor">{solicitud.personas}</span>
                  </div>
                  <div className="fila-detalle">
                    <span className="etiqueta">Solicitado:</span>
                    <span className="valor">
                      {new Date(solicitud.fechaSolicitud).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              </div>

              <div className="acciones-solicitud">
                {solicitud.estado === 'pendiente' && (
                  <>
                    <button
                      className="boton-accion aprobar"
                      onClick={() => cambiarEstadoSolicitud(solicitud._id, 'aprobada')}
                    >
                      Aprobar
                    </button>
                    <button
                      className="boton-accion rechazar"
                      onClick={() => cambiarEstadoSolicitud(solicitud._id, 'rechazada')}
                    >
                      Rechazar
                    </button>
                  </>
                )}
                {solicitud.estado !== 'pendiente' && (
                  <button
                    className="boton-accion pendiente"
                    onClick={() => cambiarEstadoSolicitud(solicitud._id, 'pendiente')}
                  >
                    Marcar como Pendiente
                  </button>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default RevisionSolicitudesSalas;
