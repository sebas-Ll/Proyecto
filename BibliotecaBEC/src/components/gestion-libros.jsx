import { useState } from 'react';
import '../css/gestion-libros.css';

const GestionLibros = () => {
  const [tabActivo, setTabActivo] = useState('form-agregar-libro');
  const [formData, setFormData] = useState({
    titulo: '',
    autor: '',
    anio: '',
    genero: '',
    formato: '',
    cantidad: '',
    descripcion: ''
  });

  const [busquedaTitulo, setBusquedaTitulo] = useState('');
  const [resultadoBusqueda, setResultadoBusqueda] = useState(null);
  const [mostrarResultado, setMostrarResultado] = useState(false);

  const API_URL = "http://localhost:4000/api/libros";

  // Maneja cambios en inputs
  const handleInputChange = (e) => {
    const { id, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [id]: value
    }));
  };

  // Cambia entre pestañazs
  const mostrarTab = (idTab) => {
    setTabActivo(idTab);
    setMostrarResultado(false);
    setResultadoBusqueda(null);
  };

  // Guarda libro en backend (POST)
  const guardarLibro = async (e) => {
    e.preventDefault();

    const dataEnviar = {
      titulo: formData.titulo,
      autor: formData.autor,
      año: Number(formData.anio),
      genero: formData.genero,
      formato: formData.formato,
      cantidad: Number(formData.cantidad),
      descripcion: formData.descripcion
    };

    try {
      const res = await fetch(`${API_URL}/admin`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(dataEnviar)
      });

      if (!res.ok) {
        alert("Error al guardar libro");
        return;
      }

      const data = await res.json();
      console.log("Libro guardado:", data);

      alert("Libro guardado correctamente!");

      // Resetea formulario
      setFormData({
        titulo: '',
        autor: '',
        anio: '',
        genero: '',
        formato: '',
        cantidad: '',
        descripcion: ''
      });

    } catch (error) {
      console.error("Error al guardar libro:", error);
      alert("Error al conectar con el servidor");
    }
  };

  // Busca libro por titulo en backend (GET)
  const buscarLibro = async () => {
    if (busquedaTitulo.trim() === "") {
      alert("Ingrese un título para buscar");
      return;
    }

    try {
      const res = await fetch(`${API_URL}/admin/${busquedaTitulo}`);

      if (res.status === 404) {
        alert("Libro no encontrado");
        setMostrarResultado(false);
        return;
      }

      const data = await res.json();
      setResultadoBusqueda(data);
      setMostrarResultado(true);
    } catch (error) {
      console.error("Error al buscar libro:", error);
      alert("Error al conectar con el servidor");
    }
  };

  return (
    <div className="contenedor">
      <div className="tabs">
        <button 
          className={`tab-boton ${tabActivo === 'form-agregar-libro' ? 'activo' : ''}`}
          onClick={() => mostrarTab('form-agregar-libro')}
        >
          Agregar Libro
        </button>

        <button 
          className={`tab-boton ${tabActivo === 'form-buscar-libro' ? 'activo' : ''}`}
          onClick={() => mostrarTab('form-buscar-libro')}
        >
          Buscar Libro
        </button>
      </div>

      <div className="form-container">
        
        {/* AGREGA LIBRO */}
        <div 
          id="form-agregar-libro" 
          className={`form-seccion ${tabActivo === 'form-agregar-libro' ? 'activo' : ''}`}
        >
          <h2>Agregar Nuevo Libro</h2>

          <form id="form-libro" onSubmit={guardarLibro}>
            
            <div className="form-grupo">
              <label htmlFor="titulo">Título:</label>
              <input 
                type="text" 
                id="titulo"
                placeholder="Ingrese título del libro"
                value={formData.titulo}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className="form-grupo">
              <label htmlFor="autor">Autor:</label>
              <input 
                type="text" 
                id="autor"
                placeholder="Ingrese nombre del autor"
                value={formData.autor}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className="form-grupo">
              <label htmlFor="anio">Año de publicación:</label>
              <input 
                type="number" 
                id="anio"
                min="1000"
                max="2025"
                placeholder="Ingrese año"
                value={formData.anio}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className="form-grupo">
              <label htmlFor="genero">Género:</label>
              <input 
                type="text" 
                id="genero"
                placeholder="Ingrese género"
                value={formData.genero}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className="form-grupo">
              <label htmlFor="formato">Formato:</label>
              <select
                id="formato"
                value={formData.formato}
                onChange={handleInputChange}
                required
              >
                <option value="">Seleccione formato</option>
                <option value="fisico">Físico</option>
                <option value="digital">Digital</option>
              </select>
            </div>

            <div className="form-grupo">
              <label htmlFor="cantidad">Cantidad:</label>
              <input 
                type="number" 
                id="cantidad"
                min="1"
                max="100000"
                placeholder="Ingrese cantidad"
                value={formData.cantidad}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className="form-grupo">
              <label htmlFor="descripcion">Descripción:</label>
              <textarea 
                id="descripcion"
                placeholder="Descripción (opcional)"
                value={formData.descripcion}
                onChange={handleInputChange}
              ></textarea>
            </div>

            <button type="submit">Guardar Libro</button>
          </form>
        </div>

        {/* BUSCA LIBROS */}
        <div 
          id="form-buscar-libro" 
          className={`form-seccion ${tabActivo === 'form-buscar-libro' ? 'activo' : ''}`}
        >
          <h2>Buscar Libro</h2>

          <div className="form-grupo">
            <label htmlFor="buscar-titulo">Título del libro:</label>
            <input 
              type="text" 
              id="buscar-titulo"
              placeholder="Búsqueda"
              value={busquedaTitulo}
              onChange={(e) => setBusquedaTitulo(e.target.value)}
            />
          </div>

          <button id="boton-buscar" onClick={buscarLibro}>
            Buscar
          </button>

          <div id="resultado-libro" className={`book-info ${mostrarResultado ? '' : 'oculto'}`}>
            <h3>Información del Libro</h3>

            <p><strong>Título:</strong> {resultadoBusqueda?.titulo}</p>
            <p><strong>Autor:</strong> {resultadoBusqueda?.autor}</p>
            <p><strong>Año:</strong> {resultadoBusqueda?.año}</p>
            <p><strong>Género:</strong> {resultadoBusqueda?.genero}</p>
            <p><strong>Formato:</strong> {resultadoBusqueda?.formato}</p>
            <p><strong>Cantidad:</strong> {resultadoBusqueda?.cantidad}</p>
            <p><strong>Descripción:</strong> {resultadoBusqueda?.descripcion}</p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default GestionLibros;


























/*----------------import { useState, useEffect } from 'react';
import '../css/gestion-libros.css';

const GestionLibros = () => {
  const [tabActivo, setTabActivo] = useState('form-agregar-libro');
  const [libros, setLibros] = useState([]);
  const [formData, setFormData] = useState({
    titulo: '',
    autor: '',
    anio: '',
    genero: '',
    formato: '',
    cantidad: '',
    descripcion: ''
  });
  const [busquedaTitulo, setBusquedaTitulo] = useState('');
  const [resultadoBusqueda, setResultadoBusqueda] = useState(null);
  const [mostrarResultado, setMostrarResultado] = useState(false);

  // Cargar libros desde localStorage al iniciar
  useEffect(() => {
    const librosGuardados = JSON.parse(localStorage.getItem("libros")) || [];
    setLibros(librosGuardados);
  }, []);

  // Manejar cambios en los inputs del formulario
  const handleInputChange = (e) => {
    const { id, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [id]: value
    }));
  };

  // Cambiar entre pestañas
  const mostrarTab = (idTab) => {
    setTabActivo(idTab);
    setMostrarResultado(false);
    setResultadoBusqueda(null);
  };

  // Guardar libro
  const guardarLibro = (e) => {
    e.preventDefault();
    
    const nuevoLibro = {
      titulo: formData.titulo,
      autor: formData.autor,
      anio: formData.anio,
      genero: formData.genero,
      formato: formData.formato,
      cantidad: formData.cantidad,
      descripcion: formData.descripcion,
    };


    
    



    const nuevosLibros = [...libros, nuevoLibro];
    setLibros(nuevosLibros);
    localStorage.setItem("libros", JSON.stringify(nuevosLibros));

    alert("Libro guardado correctamente!");
    
    // Resetear formulario
    setFormData({
      titulo: '',
      autor: '',
      anio: '',
      genero: '',
      formato: '',
      cantidad: '',
      descripcion: ''
    });
  };

  // Buscar libro
  const buscarLibro = () => {
    const titulo = busquedaTitulo.trim().toLowerCase();
    const resultado = libros.find(
      (libro) => libro.titulo.toLowerCase() === titulo
    );

    if (resultado) {
      setResultadoBusqueda(resultado);
      setMostrarResultado(true);
    } else {
      alert("Libro no encontrado");
      setMostrarResultado(false);
      setResultadoBusqueda(null);
    }
  };

  return (
    <div className="contenedor">
      <div className="tabs">
        <button 
          className={`tab-boton ${tabActivo === 'form-agregar-libro' ? 'activo' : ''}`}
          onClick={() => mostrarTab('form-agregar-libro')}
        >
          Agregar Libro
        </button>
        <button 
          className={`tab-boton ${tabActivo === 'form-buscar-libro' ? 'activo' : ''}`}
          onClick={() => mostrarTab('form-buscar-libro')}
        >
          Buscar Libro
        </button>
      </div>

      <div className="form-container">
        {/* Formulario para agregar libro ---------------------------------------------------------------------------*
        <div 
          id="form-agregar-libro" 
          className={`form-seccion ${tabActivo === 'form-agregar-libro' ? 'activo' : ''}`}
        >
          <h2>Agregar Nuevo Libro</h2>
          <form id="form-libro" onSubmit={guardarLibro}>
            <div className="form-grupo">
              <label htmlFor="titulo">Título:</label>
              <input 
                type="text" 
                id="titulo" 
                placeholder="Ingrese título del libro" 
                value={formData.titulo}
                onChange={handleInputChange}
                required 
              />
            </div>

            <div className="form-grupo">
              <label htmlFor="autor">Autor:</label>
              <input 
                type="text" 
                id="autor" 
                placeholder="Ingrese nombre del autor" 
                value={formData.autor}
                onChange={handleInputChange}
                required 
              />
            </div>

            <div className="form-grupo">
              <label htmlFor="anio">Año de publicación:</label>
              <input 
                type="number" 
                id="anio" 
                min="1000" 
                max="2025" 
                placeholder="Ingrese año de lanzamiento del libro" 
                value={formData.anio}
                onChange={handleInputChange}
                required 
              />
            </div>

            <div className="form-grupo">
              <label htmlFor="genero">Género:</label>
              <input 
                type="text" 
                id="genero" 
                placeholder="Ingrese el género literario" 
                value={formData.genero}
                onChange={handleInputChange}
                required 
              />
            </div>

            <div className="form-grupo">
              <label htmlFor="formato">Formato:</label>
              <select
              id="formato"
              value={formData.formato}
              onChange={handleInputChange}
              required
              >
                <option value="">Seleccione el formato</option>
                <option value="fisico">Fisico</option>
                <option value="digital">Digital</option>
              </select>
            </div>

            <div className="form-grupo">
              <label htmlFor="cantidad">Cantidad:</label>
              <input 
                type="number" 
                id="cantidad" 
                min="1"
                max="100000"
                placeholder="Ingrese la cantidad" 
                value={formData.cantidad}
                onChange={handleInputChange}
                required 
              />
            </div>

            <div className="form-grupo">
              <label htmlFor="descripcion">Descripción:</label>
              <textarea 
                id="descripcion" 
                placeholder="Ingrese descripción del libro (opcional)" 
                value={formData.descripcion}
                onChange={handleInputChange}
              ></textarea>
            </div>

            <button type="submit">Guardar Libro</button>
          </form>
        </div>

        {/* Formulario para buscar libro --------------------------------------------------------------------*
        <div 
          id="form-buscar-libro" 
          className={`form-seccion ${tabActivo === 'form-buscar-libro' ? 'activo' : ''}`}
        >
          <h2>Buscar Libro</h2>
          <div className="form-grupo">
            <label htmlFor="buscar-titulo">Título del libro:</label>
            <input 
              type="text" 
              id="buscar-titulo" 
              placeholder="Búsqueda" 
              value={busquedaTitulo}
              onChange={(e) => setBusquedaTitulo(e.target.value)}
            />
          </div>

          <button id="boton-buscar" onClick={buscarLibro}>
            Buscar
          </button>

          <div id="resultado-libro" className={`book-info ${mostrarResultado ? '' : 'oculto'}`}>
            <h3>Información del Libro</h3>
            <p><strong>Título:</strong> <span id="resultado-titulo">{resultadoBusqueda?.titulo}</span></p>
            <p><strong>Autor:</strong> <span id="resultado-autor">{resultadoBusqueda?.autor}</span></p>
            <p><strong>Año:</strong> <span id="resultado-anio">{resultadoBusqueda?.anio}</span></p>
            <p><strong>Género:</strong> <span id="resultado-genero">{resultadoBusqueda?.genero}</span></p>
            <p><strong>Formato:</strong> <span id="resultado-formato">{resultadoBusqueda?.formato}</span></p>
            <p><strong>Cantidad:</strong> <span id="resultado-cantidad">{resultadoBusqueda?.cantidad}</span></p>
            <p>
              <strong>Descripción:</strong>
              <span id="resultado-descripcion">{resultadoBusqueda?.descripcion}</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GestionLibros;---------------*/