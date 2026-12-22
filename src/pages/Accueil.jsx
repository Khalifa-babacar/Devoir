import { Link } from "react-router-dom";

function Accueil({ nbFilms }) {
  return (
    <div className="text-center mt-5">
      <h1 className="fw-bold">Gestion de films</h1>
      <p className="text-muted">Bienvenue dans votre collection de films.</p>

      <div className="card border-0 shadow mx-auto mb-4" style={{ maxWidth: "260px" }}>
        <div className="card-body">
          <p className="display-3 fw-bold mb-0">{nbFilms}</p>
          <p className="text-muted mb-0">films disponibles</p>
        </div>
      </div>

      <Link className="btn btn-primary rounded-pill px-4" to="/films">Voir les films</Link>
    </div>
  );
}

export default Accueil;