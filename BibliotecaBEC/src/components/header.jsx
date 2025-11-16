import '../css/header.css'; // Importamos el CSS específico del componente

const Header = () => {
  return (
    <header className="logo">
        <div className="logo-img">
            <img src="../src/assets/img/logo.webp" width="70px" alt="Logo BEC" />
        </div>
        <div className="logo-text">
            <h1>BEC</h1>
            <p>Biblioteca Estación Central</p>
        </div>
    </header>
  )
}

export default Header