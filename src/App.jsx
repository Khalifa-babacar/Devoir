import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import data from "./data/films";
import Navbar from "./components/Navbar";
import Accueil from "./pages/Accueil";
import Films from "./pages/Films";
import Ajouter from "./pages/Ajouter";
import Favoris from "./pages/Favoris";

function App() {
  const [films, setFilms] = useState(data);

  const ajouterFilm = (film) => {
    setFilms([...films, { ...film, id: Date.now() }]);
  };

  const basculerFavori = (id) => {
    setFilms(films.map((f) => (f.id === id ? { ...f, favori: !f.favori } : f)));
  };

  const supprimerFilm = (id) => {
    const i = films.findIndex((f) => f.id === id);
    setFilms([...films.slice(0, i), ...films.slice(i + 1)]);
  };

  const nbFavoris = films.filter((f) => f.favori).length;

  return (
    <>
      <Navbar nbFavoris={nbFavoris} />
      <div className="container mt-4">
        <Routes>
          <Route path="/" element={<Accueil nbFilms={films.length} />} />
          <Route path="/films" element={<Films films={films} onFavori={basculerFavori} onSupprimer={supprimerFilm} />} />
          <Route path="/ajouter" element={<Ajouter onAjouter={ajouterFilm} />} />
          <Route path="/favoris" element={<Favoris films={films} onFavori={basculerFavori} onSupprimer={supprimerFilm} />} />
        </Routes>
      </div>
    </>
  );
}

export default App;