import MovieDetails from "./components/MovieDetails";
import { useState, useEffect } from "react";
import useDebounce from "./hooks/useDebounce";
import "./App.css";

const API_KEY = import.meta.env.VITE_OMDB_API_KEY;

function App() {
  const [search, setSearch] = useState("Avengers");
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [page, setPage] = useState(1);
const [totalResults, setTotalResults] = useState(0);

async function showMovieDetails(id) {
  try {
    const response = await fetch(
      `https://www.omdbapi.com/?apikey=${API_KEY}&i=${id}&plot=full`
    );

    const data = await response.json();

    if (data.Response === "True") {
      setSelectedMovie(data);
    } else {
      alert(data.Error || "Movie details not found");
    }
  } catch (error) {
    alert("Unable to load movie details");
  }
}


  const debouncedSearch = useDebounce(search, 500);

  useEffect(() => {
    if (!debouncedSearch.trim()) {
      setMovies([]);
      setError("");
      setLoading(false);
      return;
    }

    const controller = new AbortController();

    async function fetchMovies() {
      setLoading(true);
      setError("");

      try {
       const response = await fetch(
  `https://www.omdbapi.com/?apikey=${API_KEY}&s=${encodeURIComponent(debouncedSearch)}&page=${page}`,
  { signal: controller.signal }
);

        const data = await response.json();

        if (data.Response === "True") {
  setMovies(data.Search);
  setTotalResults(Number(data.totalResults));
  setError("");
} else {
  setMovies([]);
  setTotalResults(0);
  setError(data.Error || "No movies found");
}

      } catch (err) {
        if (err.name !== "AbortError") {
          setError("Something went wrong!");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchMovies();

    return () => {
      controller.abort();
    };

  }, [debouncedSearch, page]);

  return (
    <div className="app">

      <nav className="navbar">
        <h1>🎬 MovieHub</h1>
      </nav>

      <section className="hero">
        <h2>Discover Your Next Favorite Movie</h2>
        <p>Explore movies, discover stories and enjoy cinema.</p>

        <input
  type="text"
  placeholder="Search your favourite movies..."
  value={search}
  onChange={(e) => {
    setSearch(e.target.value);
    setPage(1);
  }}
/>
      </section>

      <section className="movie-section">
        <h2>Movie Search Results</h2>

        {loading && (
          <p className="message">Searching movies...</p>
        )}

        {error && !loading && (
          <p className="error">{error}</p>
        )}

        <div className="movie-grid">
          {!loading && movies.map((movie) => (
            <div
  className="movie-card"
  key={movie.imdbID}
  onClick={() => showMovieDetails(movie.imdbID)}
>

              <img
                src={
                  movie.Poster !== "N/A"
                    ? movie.Poster
                    : "https://placehold.co/300x450?text=No+Poster"
                }
                alt={movie.Title}
              />

              <h3>{movie.Title}</h3>
              <p>Year: {movie.Year}</p>
              <p>Type: {movie.Type}</p>

            </div>
          ))}
     
        </div>

        {/* Pagination Buttons */}
        {totalResults > 10 && (
          <div className="pagination">
            <button
              onClick={() => setPage(page - 1)}
              disabled={page === 1}
            >
              Previous
            </button>

            <span>
              Page {page} of {Math.ceil(totalResults / 10)}
            </span>

            <button
              onClick={() => setPage(page + 1)}
              disabled={page >= Math.ceil(totalResults / 10)}
            >
              Next
            </button>
          </div>
        )}

      </section>

      <footer>
        <p>© 2026 MovieHub | Powered by OMDb API</p>
      </footer>


      {/* Movie Details Popup */}
      <MovieDetails
        movie={selectedMovie}
        onClose={() => setSelectedMovie(null)}
      />

    </div>
  );
}

export default App;
