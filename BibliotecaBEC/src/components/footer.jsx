import '../css/footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
        <p>Creada por</p>
        <p>&copy; Derechos Reservados</p>
        <p>{currentYear}</p>
    </footer>
  )
}

export default Footer;