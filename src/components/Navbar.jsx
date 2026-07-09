import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">

<div className="logo">
  📚 Blog Educativo - Samuel Gomez
</div>
      <div className="menu">

        <Link to="/">
          Inicio
        </Link>

        <Link to="/teorias">
          Teorías
        </Link>

        <Link to="/educacion-especial">
          Educación Especial
        </Link>

        <Link to="/neuroeducacion">
          Neuroeducación
        </Link>

      </div>

    </nav>
  );
}

export default Navbar;