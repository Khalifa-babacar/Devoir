import { useState } from "react";
import FilmCard from "../components/FilmCard";

function Films({ films, onFavori, onSupprimer }) {
  const [recherche, setRecherche] = useState("");

  const resultats = films.filter((f) =>
    f.titre.toLowerCase().includes(recherche.toLowerCase())
  );

  return (
    <>
      <h2 className="text-center mb-3">Liste des films</h2>

      <div className="input-group mx-auto mb-4 border rounded-pill shadow-sm overflow-hidden" style={{ maxWidth: "500px" }}>
        <span className="input-group-text bg-white border-0 ps-3"></span>
        <input
          className="form-control border-0 shadow-none"
          placeholder="Rechercher un film..."
          value={recherche}
          onChange={(e) => setRecherche(e.target.value)}
        />
        {recherche && (
          <button className="btn border-0 pe-3" onClick={() => setRecherche("")}>
            ✕
          </button>
        )}
      </div>

      {resultats.length === 0 && (
        <p className="text-center text-muted">Aucun film trouvé.</p>
      )}

      <div className="row g-3">
        {resultats.map((film) => (
          <div className="col-sm-6 col-lg-3" key={film.id}>
            <FilmCard film={film} onFavori={onFavori} onSupprimer={onSupprimer} />
          </div>
        ))}
      </div>
    </>
  );
}

export default Films;