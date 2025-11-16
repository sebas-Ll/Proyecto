import { useState, useEffect } from 'react';
import '../css/prestamo-salas.css';

const SolicitudSalaLectura = () => {
  const [datosFormulario, setDatosFormulario] = useState({
    nombre: '',
    rut: '',
    email: '',
    fecha: '',
    hora: '',
    sala: '',
    personas: 1
  });

  const [solicitudes, setSolicitudes] = useState([]);
  const [mensajeEstado, setMensajeEstado] = useState('');

  // Manejo de inputs
  const manejarCambioInput = (e) => {
    const { name, value } = e.target;
    setDatosFormulario({
      ...datosFormulario,
      [name]: value
    });
  };

  // Funcion para obtener solicitudes del usuario
  const cargarSolicitudes = async (email) => {
    try {
      const res = await fetch(
        `http://localhost:4000/api/prestamosalas/admin/correo/${email}`
      );

      if (!res.ok) {
        setSolicitudes([]);
        return;
      }

      const data = await res.json();
      setSolicitudes(data);
    } catch (error) {
      console.error("Error al obtener solicitudes:", error);
      setMensajeEstado("Error al conectar con el servidor");
    }
  };

  // Envia solicitud al backend
  const manejarEnvio = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch(
        "http://localhost:4000/api/prestamosalas/admin",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(datosFormulario)
        }
      );

      if (!res.ok) {
        setMensajeEstado("Error al registrar la solicitud");
        return;
      }

      const data = await res.json();

      setMensajeEstado("Solicitud enviada correctamente");
      
      // Actualiza la lista inmediatamente
      cargarSolicitudes(datosFormulario.email);

      // Limpia el formulario
      setDatosFormulario({
        nombre: '',
        rut: '',
        email: '',
        fecha: '',
        hora: '',
        sala: '',
        personas: 1
      });

    } catch (error) {
      console.error("Error:", error);
      setMensajeEstado("Error al conectar con el servidor");
    }
  };

  return (
    <div className="solicitud-sala">
      <h2>Solicitar Sala de Lectura</h2>

      {/* Estado */}
      {mensajeEstado && (
        <div className="mensaje-estado">
          {mensajeEstado}
        </div>
      )}

      {/* Formulario */}
      <form onSubmit={manejarEnvio} className="formulario-solicitud">

        <div className="grupo-formulario">
          <label>Nombre completo:</label>
          <input
            type="text"
            name="nombre"
            placeholder="Ingrese nombre completo"
            value={datosFormulario.nombre}
            onChange={manejarCambioInput}
            required
          />
        </div>

        <div className="grupo-formulario">
          <label>RUT:</label>
          <input
            type="text"
            name="rut"
            placeholder="Ingrese rut"
            value={datosFormulario.rut}
            onChange={manejarCambioInput}
            required
          />
        </div>

        <div className="grupo-formulario">
          <label>Correo:</label>
          <input
            type="email"
            name="email"
            placeholder="Ingrese correo electronico"
            value={datosFormulario.email}
            onChange={(e) => {
              manejarCambioInput(e);
              cargarSolicitudes(e.target.value); // carga automática
            }}
            required
          />
        </div>

        <div className="grupo-formulario">
          <label>Fecha deseada:</label>
          <input
            type="date"
            name="fecha"
            value={datosFormulario.fecha}
            onChange={manejarCambioInput}
            required
          />
        </div>

        <div className="grupo-formulario">
          <label>Hora:</label>
          <select 
            name="hora"
            value={datosFormulario.hora}
            onChange={manejarCambioInput}
            required
          >
            <option value="">Selecciona una hora</option>
            <option value="09:00">09:00 AM</option>
            <option value="10:00">10:00 AM</option>
            <option value="11:00">11:00 AM</option>
            <option value="14:00">02:00 PM</option>
            <option value="15:00">03:00 PM</option>
            <option value="16:00">04:00 PM</option>
          </select>
        </div>

        <div className="grupo-formulario">
          <label>Sala:</label>
          <select 
            name="sala"
            value={datosFormulario.sala}
            onChange={manejarCambioInput}
            required
          >
            <option value="">Selecciona una sala</option>
            <option value="sala-1">Sala Individual 1</option>
            <option value="sala-2">Sala Individual 2</option>
            <option value="sala-grupo">Sala Grupal</option>
            <option value="sala-silenciosa">Sala Silenciosa</option>
          </select>
        </div>

        <div className="grupo-formulario">
          <label>Número de personas:</label>
          <input
            type="number"
            name="personas"
            min="1"
            max="10"
            value={datosFormulario.personas}
            onChange={manejarCambioInput}
            required
          />
        </div>

        <button type="submit" className="boton-enviar">
          Enviar Solicitud
        </button>
      </form>

      {/* Lista de solicitudes */}
      <div className="lista-solicitudes">
        <h3>Solicitudes Registradas</h3>

        {solicitudes.length === 0 ? (
          <p>No hay solicitudes registradas para este correo</p>
        ) : (
          solicitudes.map((solicitud) => (
            <div key={solicitud._id} className="item-solicitud">
              <div className="info-solicitud">
                <p><strong>Sala:</strong> {solicitud.sala}</p>
                <p><strong>Fecha:</strong> {solicitud.fecha} a las {solicitud.hora}</p>
                <p><strong>Personas:</strong> {solicitud.personas}</p>
                <p>
                  <strong>Estado: </strong>
                  <span className={`estado ${solicitud.estado}`}>
                    {solicitud.estado}
                  </span>
                </p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default SolicitudSalaLectura;
