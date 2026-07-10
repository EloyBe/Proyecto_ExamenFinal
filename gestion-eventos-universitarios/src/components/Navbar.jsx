import { Link } from "react-router-dom";

function Navbar() {

  return (

    <nav className="navbar navbar-dark bg-dark">

      <div className="container">

        <Link
          className="navbar-brand"
          to="/"
        >
          Eventos UC
        </Link>

        <div>

          <Link
            className="btn btn-light me-2"
            to="/"
          >
            Inicio
          </Link>
          
          <Link
            className="btn btn-light me-2"
            to="/eventos"
          >
            Eventos
          </Link>

          <Link
            className="btn btn-light me-2"
            to="/participantes"
          >
            Participantes
          </Link>

          <Link
            className="btn btn-light me-2"
            to="/inscripciones"
          >
            Inscripciones
          </Link>

        </div>

      </div>

    </nav>

  );

}

export default Navbar;