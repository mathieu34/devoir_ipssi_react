import { useEffect, useState } from "react";

interface Movie {
  _id: string;
  title: string;
  director: string;
  year: number;
}

export default function App() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [error, setError] = useState<string | null>(null);

  // Charger les films au démarrage
  useEffect(() => {
    fetch("http://localhost:3000/api/movies")
      .then((response) => response.json())
      .then((data) => setMovies(data))
      .catch((error) => {
        console.error("Erreur API:", error);
        setError("Impossible de charger les films");
      });
  }, []);

  return (
    <div style={{ maxWidth: 560, margin: "40px auto", fontFamily: "system-ui" }}>
      <h1>Gestionnaire de Films</h1>

      {error && <p style={{ color: "crimson" }}>{error}</p>}

      <ul style={{ listStyle: "none", padding: 0, marginTop: 16 }}>
        {movies.map((movie) => (
          <li
            key={movie._id}
            style={{
              padding: 12,
              border: "1px solid #ddd",
              borderRadius: 8,
              marginBottom: 8,
            }}
          >
            <strong>{movie.title}</strong>
            <div>Réalisateur : {movie.director}</div>
            <div>Année : {movie.year}</div>
          </li>
        ))}
      </ul>
    </div>
  );
}


