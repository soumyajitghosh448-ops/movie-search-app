
function MovieDetails({ movie, onClose }) {
  if (!movie) return null;

  return (
    <div className="details-overlay">
      <div className="details-container">

        <button className="close-btn" onClick={onClose}>
          ✕
        </button>

        <img
          src={
            movie.Poster !== "N/A"
              ? movie.Poster
              : "https://placehold.co/300x450?text=No+Poster"
          }
          alt={movie.Title}
        />

        <div className="details-info">

          <h2>{movie.Title}</h2>

          <p><b>Year:</b> {movie.Year}</p>

          <p><b>Released:</b> {movie.Released}</p>

          <p><b>Genre:</b> {movie.Genre}</p>

          <p><b>Director:</b> {movie.Director}</p>

          <p><b>Actors:</b> {movie.Actors}</p>

          <p><b>Runtime:</b> {movie.Runtime}</p>

          <p><b>Language:</b> {movie.Language}</p>

          <p><b>IMDb Rating:</b> ⭐ {movie.imdbRating}</p>

          <p><b>Plot:</b> {movie.Plot}</p>

        </div>

      </div>
    </div>
  );
}

export default MovieDetails;
