import "./Header.css";

function Header() {
  return (
    <header className="header">
      <h1>TechSolutions</h1>

      <nav>
        <ul className="menu">
          <li>Inicio</li>
          <li>Servicios</li>
          <li>Nosotros</li>
          <li>Contacto</li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;