import { useState, useEffect } from "react";
import Link from "next/link";
import MovieCard from "./MovieCard";

export default function MovieSearch() {
  const [query, setQuery] = useState("");
  const [type, setType] = useState("");
  const [year, setYear] = useState("");
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (query.trim().length < 3) {
      setMovies([]);
      return;
    }

    setLoading(true);

    const url = `https://www.omdbapi.com/?apikey=e8478fed&s=${query}&type=${type}&y=${year}`;

    fetch(url)
      .then((res) => res.json())
      .then((data) => {
        if (data.Response === "True") {
          setMovies(data.Search);
        } else {
          setMovies([]);
        }
      })
      .catch(() => setMovies([]))
      .finally(() => setLoading(false));
  }, [query, type, year]);

  return (
    <div>
      {/* Search Bar */}
      <input
        type="text"
        placeholder="Search movies..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        style={{ width: "100%", padding: "12px", marginBottom: "10px" }}
      />

      {/* Filters */}
      <div style={{ display: "flex", gap: "10px", marginBottom: "15px" }}>
        <select value={type} onChange={(e) => setType(e.target.value)}>
          <option value="">All</option>
          <option value="movie">Movie</option>
          <option value="series">Series</option>
        </select>

        <select value={year} onChange={(e) => setYear(e.target.value)}>
          <option value="">Any Year</option>
          <option value="2024">2024</option>
          <option value="2023">2023</option>
          <option value="2022">2022</option>
        </select>
      </div>

      {loading && <p>Loading...</p>}

      {/* Suggestions */}
      <div style={{ display: "flex", flexWrap: "wrap" }}>
        {movies.map((movie) => (
          <Link key={movie.imdbID} href={`/movies/${movie.imdbID}`}>
            <MovieCard movie={movie} />
          </Link>
        ))}
      </div>
    </div>
  );
}
