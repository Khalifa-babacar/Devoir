import { useState } from "react";

function Note({ note }) {
  return (
    <div className="d-flex align-items-center gap-2 mt-1">
      <span className="position-relative d-inline-block fs-5" style={{ color: "#ddd", lineHeight: 1 }}>
        ★★★★★
        <span
          className="position-absolute top-0 start-0 overflow-hidden text-nowrap"
          style={{ width: `${note * 10}%`, color: "#f5c518" }}
        >
          ★★★★★
        </span>
      </span>
      <span className="fw-bold">{note}</span>
      <span className="text-muted small">/10</span>
    </div>
  );
}

function FilmCard({ film, onFavori, onSupprimer }) {
  const [survol, setSurvol] = useState(false);
  const douceur = "all 0.8s ease-in-out";

  const source = film.image.startsWith("/")
    ? import.meta.env.BASE_URL + film.image.slice(1)
    : film.image;

  return (
    <div className="card h-100 border-0 shadow overflow-hidden">
      <div
        className="position-relative overflow-hidden text-center"
        style={{ aspectRatio: "2 / 3" }}
        onMouseEnter={() => setSurvol(true)}
        onMouseLeave={() => setSurvol(false)}
      >
        <img
          src={source}
          alt={film.titre}
          className="w-100 h-100"
          style={{ objectFit: "cover", transform: survol ? "scale(1.05)" : "scale(1)", transition: douceur }}
        />
        <div
          className="position-absolute top-0 start-0 w-100 h-100 d-flex flex-column justify-content-center text-white p-3"
          style={{
            backgroundColor: "rgba(0, 0, 0, 0.75)",
            opacity: survol ? 1 : 0,
            transform: survol ? "translateY(0)" : "translateY(30px)",
            transition: douceur,
          }}
        >
          <p className="mb-1">Réalisateur : {film.realisateur}</p>
          <p className="mb-1">Année : {film.annee}</p>
          <p className="mb-0">Genre : {film.genre}</p>
        </div>

        <button
          className="rounded-circle border-0 position-absolute top-0 end-0 m-2 d-flex align-items-center justify-content-center"
          style={{ width: "36px", height: "36px", backgroundColor: "rgba(0, 0, 0, 0.5)", color: film.favori ? "#ffc107" : "white" }}
          onClick={() => onFavori(film.id)}
          title={film.favori ? "Retirer des favoris" : "Ajouter aux favoris"}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill={film.favori ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
            <path d="M12 3l2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3l-5.6 2.9 1.1-6.2L3 9.6l6.2-.9z" />
          </svg>
        </button>
      </div>

      <div className="card-body d-flex align-items-center justify-content-between gap-2">
        <div className="overflow-hidden">
          <h5 className="card-title mb-0 text-truncate">{film.titre}</h5>
          <Note note={film.note} />
        </div>
        {onSupprimer && (
          <button className="btn btn-sm btn-outline-danger border-0" onClick={() => onSupprimer(film.id)} title="Supprimer">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6M10 11v5M14 11v5" />
            </svg>
          </button>
        )}
      </div>
    </div>
  );
}

export default FilmCard;   