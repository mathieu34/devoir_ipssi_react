import { useEffect, useState } from "react";
import MovieCard from "./components/MovieCard";

interface Movie {
  _id: string;
  title: string;
  director: string;
  year: number;
  genre: string;
  poster?: string;
}

export default function App() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [search, setSearch] = useState("");
  const [genre, setGenre] = useState("");
  const [sortByYear, setSortByYear] = useState(false); 

  useEffect(() => {
    let url = `http://localhost:3000/api/movies?title=${search}`;

    if (genre) url += `&genre=${genre}`; //ajout dans l'url
    if (sortByYear) url += `&sort=year`; 

    fetch(url)
      .then((res) => res.json())
      .then((data) => setMovies(data));
  }, [search, genre, sortByYear]);

  return (
    <div>
      <h1>Movie</h1>

      {/* Barre simple */}
      <input
        type="text"
        placeholder="Rechercher..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <select
        value={genre}
        onChange={(e) => setGenre(e.target.value)}
      >
        <option value="">Tous</option>
        <option value="Action">Action</option>
        <option value="Drama">Drama</option>
        <option value="Science-Fiction">Science-Fiction</option>
      </select>

      {/*Bouton simple */}
      <button onClick={() => setSortByYear(true)}>
        Trier par année
      </button>

      <div>
        {movies.map((movie) => (
          <MovieCard key={movie._id} movie={movie} onDelete={() => {}} />
        ))}
      </div>
    </div>
  );
}
