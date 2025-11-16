import { useState } from 'react';
import '../css/gestion-usuarios.css';

const FichaRegistroUsuarios = () => {
  const [correoBusqueda, setCorreoBusqueda] = useState('');
  const [usuario, setUsuario] = useState(null);
  const [mostrarFicha, setMostrarFicha] = useState(false);
  const [mensajeEstado, setMensajeEstado] = useState('');

  // Busca usuario en el backend
  const buscarUsuario = async () => {
    if (!correoBusqueda) {
      setMensajeEstado('Por favor ingrese un correo electrónico');
      return;
    }

    try {
      const response = await fetch(
        `http://localhost:4000/api/usuarios/admin/${correoBusqueda}`
      );

      if (!response.ok) {
        if (response.status === 404) {
          setMensajeEstado('Usuario no encontrado');
          setUsuario(null);
          setMostrarFicha(false);
        } else {
          setMensajeEstado('Error al buscar usuario en el servidor');
        }
        return;
      }

      const data = await response.json();
      setUsuario({
        ...data,
        fechaRegistro: new Date(data.fechaRegistro).toLocaleDateString('es-CL'),
      });

      setMostrarFicha(true);
      setMensajeEstado('Usuario encontrado exitosamente');
    } catch (error) {
      console.error(error);
      setMensajeEstado('Error al conectar con el servidor');
    }
  };

  // Hace una nueva bsqueda
  const nuevaBusqueda = () => {
    setCorreoBusqueda('');
    setUsuario(null);
    setMostrarFicha(false);
    setMensajeEstado('');
  };

  // Pone la fecha actual
  const obtenerFechaActual = () => {
    return new Date().toLocaleDateString('es-CL');
  };

  return (
    <div className="contenedor-principal">
      <header className="encabezado">
        <h1>Consulta de Ficha de Usuario</h1>
        <p>administrador</p>
      </header>

      {/* Seccion de busqueda */}
      <div className="seccion-busqueda">
        <h2>Buscar Usuario</h2>
        <div className="grupo-busqueda">
          <label htmlFor="correo-busqueda">Ingrese el correo a buscar:</label>
          <input 
            type="email" 
            id="correo-busqueda" 
            placeholder="ejemplo@correo.com"
            value={correoBusqueda}
            onChange={(e) => setCorreoBusqueda(e.target.value)}
          />
          <button id="boton-buscar" onClick={buscarUsuario}>
            Buscar
          </button>
        </div>
      </div>

      {/* Mensaje de estado */}
      <div id="mensaje-estado" className={`mensaje ${mensajeEstado ? '' : 'oculto'}`}>
        {mensajeEstado}
      </div>

      {/* Ficha del usuario */}
      <div id="ficha-usuario" className={`ficha-contenedor ${mostrarFicha ? '' : 'oculto'}`}>
        <div className="ficha-encabezado">
          <h2>Ficha de Usuario</h2>
          <div className="fecha-consulta">
            Fecha de consulta:
            <span id="fecha-actual">{obtenerFechaActual()}</span>
          </div>
        </div>

        <div className="ficha-contenido">
          <div className="campo-ficha">
            <label className="etiqueta-campo">Nombre Completo:</label>
            <div className="valor-campo">{usuario?.nombre}</div>
          </div>

          <div className="campo-ficha">
            <label className="etiqueta-campo">RUT:</label>
            <div className="valor-campo">{usuario?.rut}</div>
          </div>

          <div className="campo-ficha">
            <label className="etiqueta-campo">Correo Electronico:</label>
            <div className="valor-campo">{usuario?.correo}</div>
          </div>

          <div className="campo-ficha">
            <label className="etiqueta-campo">Telefono:</label>
            <div className="valor-campo">{usuario?.telefono}</div>
          </div>

          <div className="campo-ficha">
            <label className="etiqueta-campo">Direccion:</label>
            <div className="valor-campo">{usuario?.direccion}</div>
          </div>

          <div className="campo-ficha">
            <label className="etiqueta-campo">Tipo de Usuario:</label>
            <div className="valor-campo">{usuario?.tipo}</div>
          </div>

          <div className="campo-ficha">
            <label className="etiqueta-campo">Fecha de Registro:</label>
            <div className="valor-campo">{usuario?.fechaRegistro}</div>
          </div>
        </div>

        <div className="ficha-pie">
          <button id="boton-nueva-busqueda" onClick={nuevaBusqueda}>
            Nueva Busqueda
          </button>
        </div>
      </div>
    </div>
  );
};

export default FichaRegistroUsuarios;





































/*import { useState } from 'react';
import '../css/gestion-usuarios.css';

const FichaRegistroUsuarios = () => {
  const [correoBusqueda, setCorreoBusqueda] = useState('');
  const [usuario, setUsuario] = useState(null);
  const [mostrarFicha, setMostrarFicha] = useState(false);
  const [mensajeEstado, setMensajeEstado] = useState('');

  // Funcion para buscar usuario
  const buscarUsuario = () => {
    if (!correoBusqueda) {
      setMensajeEstado('Por favor ingrese un correo electrónico');
      return;
    }

    // Simulacion de busqueda - luego hay que reemplazar con la base de datos 
    const usuarioEjemplo = {
      nombre: "Juan Pérez González",
      rut: "12.345.678-9",
      correo: correoBusqueda,
      telefono: "+56 9 1234 5678",
      direccion: "Av. Principal 123, Estación Central",
      tipo: "Estudiante",
      fechaRegistro: "15/03/2024"
    };

    setUsuario(usuarioEjemplo);
    setMostrarFicha(true);
    setMensajeEstado('Usuario encontrado exitosamente');
  };

  // Funcion para nueva busqueda
  const nuevaBusqueda = () => {
    setCorreoBusqueda('');
    setUsuario(null);
    setMostrarFicha(false);
    setMensajeEstado('');
  };

  // Obtiene fecha actual - para cuando este la base dd datos
  const obtenerFechaActual = () => {
    return new Date().toLocaleDateString('es-CL');
  };


//--------------seccion de los apartados de la ficha del usuairo----------

  return (
    <div className="contenedor-principal">
      <header className="encabezado">
        <h1>Consulta de Ficha de Usuario</h1>
        <p>administrador</p>
      </header>

      {/* Sección de búsqueda -----------------------------------------------------*
      <div className="seccion-busqueda">
        <h2>Buscar Usuario</h2>
        <div className="grupo-busqueda">
          <label htmlFor="correo-busqueda">Ingrese el correo a buscar:</label>
          <input 
            type="email" 
            id="correo-busqueda" 
            placeholder="ejemplo@correo.com"
            value={correoBusqueda}
            onChange={(e) => setCorreoBusqueda(e.target.value)}
          />
          <button id="boton-buscar" onClick={buscarUsuario}>
            Buscar
          </button>
        </div>
      </div>

      {/* Mensaje de estado --------------------------------------------------------------------------*
      <div id="mensaje-estado" className={`mensaje ${mensajeEstado ? '' : 'oculto'}`}>
        {mensajeEstado}
      </div>

      {/* Ficha del usuario ---------------------------------------------------------------------------*
      <div id="ficha-usuario" className={`ficha-contenedor ${mostrarFicha ? '' : 'oculto'}`}>
        <div className="ficha-encabezado">
          <h2>Ficha de Usuario</h2>
          <div className="fecha-consulta">
            Fecha de consulta:
            <span id="fecha-actual">{obtenerFechaActual()}</span>
          </div>
        </div>

        <div className="ficha-contenido">
          <div className="campo-ficha">
            <label className="etiqueta-campo">Nombre Completo:</label>
            <div className="valor-campo" id="nombre-usuario">
              {usuario?.nombre}
            </div>
          </div>

          <div className="campo-ficha">
            <label className="etiqueta-campo">RUT:</label>
            <div className="valor-campo" id="rut-usuario">
              {usuario?.rut}
            </div>
          </div>

          <div className="campo-ficha">
            <label className="etiqueta-campo">Correo Electrónico:</label>
            <div className="valor-campo" id="correo-usuario">
              {usuario?.correo}
            </div>
          </div>

          <div className="campo-ficha">
            <label className="etiqueta-campo">Teléfono:</label>
            <div className="valor-campo" id="telefono-usuario">
              {usuario?.telefono}
            </div>
          </div>

          <div className="campo-ficha">
            <label className="etiqueta-campo">Dirección:</label>
            <div className="valor-campo" id="direccion-usuario">
              {usuario?.direccion}
            </div>
          </div>

          <div className="campo-ficha">
            <label className="etiqueta-campo">Tipo de Usuario:</label>
            <div className="valor-campo" id="tipo-usuario">
              {usuario?.tipo}
            </div>
          </div>

          <div className="campo-ficha">
            <label className="etiqueta-campo">Fecha de Registro:</label>
            <div className="valor-campo" id="fecha-registro">
              {usuario?.fechaRegistro}
            </div>
          </div>
        </div>

        <div className="ficha-pie">
          <button id="boton-nueva-busqueda" onClick={nuevaBusqueda}>
            Nueva Búsqueda
          </button>
        </div>
      </div>
    </div>
  );
};

export default FichaRegistroUsuarios;  */