export default function MovieStats({ movie }) {
  return (
    <div className="movie-detail-card">
      <img
        src={movie.Poster !== "N/A" ? movie.Poster : "/images/default.png"}
        alt={movie.Title}
      />

      <div className="movie-detail-content">
        <h1>{movie.Title}</h1>

        <p><strong>Year:</strong> {movie.Year}</p>
        <p><strong>Genre:</strong> {movie.Genre}</p>
        <p><strong>Director:</strong> {movie.Director}</p>
        <p><strong>Actors:</strong> {movie.Actors}</p>

        <p className="rating">
          ⭐ {movie.imdbRating} / 10
        </p>

        <p className="plot">
          <strong>Plot:</strong> {movie.Plot}
        </p>
      </div>
    </div>
  );
}
