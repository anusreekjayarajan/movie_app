import { Link, useLocation } from "react-router-dom";
import Poster from "./Poster";
import { hasValue } from "../api";

export default function MovieCard({ movie }) {
  const { search } = useLocation();
  return (
    <article className="card">
      <Link to={`/movie/${movie.imdbID}`} state={{ from: search }} className="card-poster" aria-label={`View details for ${movie.Title}`}>
        <Poster src={movie.Poster} title={movie.Title} />
      </Link>
      <div className="card-body">
        <h3>{movie.Title}</h3>
        <p className="meta">
          <span>{movie.Year}</span>
          {hasValue(movie.imdbRating) && <span className="rating">★ {movie.imdbRating}</span>}
        </p>
        <p className="plot">{hasValue(movie.Plot) ? movie.Plot : "No plot summary available."}</p>
      </div>
    </article>
  );
}