interface Movie {
  _id: string;
  title: string;
  year: number;
  genre: string;
  poster?: string;
}

interface Props {
  movie: Movie;
  onDelete: (id: string) => void;
}

export default function MovieCard({ movie, onDelete }: Props) {
  return (
    <div style={{ border: "1px solid black", padding: 10 }}>
      
      {movie.poster && (
        <img
          src={movie.poster}
          alt={movie.title}
          width="150"
        />
      )}

      <p><strong>{movie.title}</strong></p>

      <p>{movie.year} - {movie.genre}</p>

      <button
        onClick={() => onDelete(movie._id)}
        style={{ backgroundColor: "red", color: "white" }}
      >
        Supprimer
      </button>

    </div>
  );
}
