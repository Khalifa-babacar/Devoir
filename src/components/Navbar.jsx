import { Link, NavLink } from "react-router-dom";

function Navbar({ nbFavoris }) {
  const style = ({ isActive }) =>
    "nav-link px-3 rounded-pill " + (isActive ? "bg-white text-primary fw-bold" : "text-white");

  return (
    <nav className="navbar navbar-dark bg-primary bg-gradient shadow-sm">
      <div className="container">
        <Link className="navbar-brand fw-bold" to="/"> CineFilms</Link>

        <div className="d-flex flex-wrap align-items-center gap-2">
          <NavLink className={style} to="/" end>Accueil</NavLink>
          <NavLink className={style} to="/films">Films</NavLink>
          <NavLink className={style} to="/ajouter">Ajouter</NavLink>
          <NavLink className={style} to="/favoris">
            ★ Favoris
            <span className="badge rounded-pill bg-warning text-dark ms-2">{nbFavoris}</span>
          </NavLink>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;     