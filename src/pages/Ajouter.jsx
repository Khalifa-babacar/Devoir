import { useState } from "react";

const vide = { titre: "", realisateur: "", annee: "", genre: "", note: "", image: "" };

function Ajouter({ onAjouter }) {
  const [film, setFilm] = useState(vide);

  const changer = (e) => {
    setFilm({ ...film, [e.target.name]: e.target.value });
  };

  const valider = (e) => {
    e.preventDefault();
    onAjouter({ ...film, annee: Number(film.annee), note: Number(film.note) });
    setFilm(vide);
  };

  return (
    <form onSubmit={valider}>
      <h2>Ajouter un film</h2>
      <input className="form-control mb-2" name="titre" placeholder="Titre" value={film.titre} onChange={changer} required />
      <input className="form-control mb-2" name="realisateur" placeholder="Réalisateur" value={film.realisateur} onChange={changer} required />
      <input className="form-control mb-2" type="number" name="annee" placeholder="Année" value={film.annee} onChange={changer} required />
      <input className="form-control mb-2" name="genre" placeholder="Genre" value={film.genre} onChange={changer} required />
      <input className="form-control mb-2" type="number" min="0" max="10" name="note" placeholder="Note (0 à 10)" value={film.note} onChange={changer} required />
      <input className="form-control mb-2" type="text" name="image" placeholder="Image : " value={film.image} onChange={changer} required />
      <button className="btn btn-success" type="submit">Ajouter</button>
    </form>
  );
}

export default Ajouter;