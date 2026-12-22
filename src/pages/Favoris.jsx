import FilmCard from "../components/FilmCard";

function Favoris({ films, onFavori }) {
  const favoris = films.filter((f) => f.favori);

  return (
    <>
      <h2>Films favoris</h2>
      <div className="row g-3">
        {favoris.map((film) => (
          <div className="col-sm-6 col-lg-3" key={film.id}>
            <FilmCard film={film} onFavori={onFavori} />
          </div>
        ))}
      </div>
    </>
  );
}

export default Favoris; 