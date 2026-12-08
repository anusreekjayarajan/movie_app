import { useEffect, useState } from "react";
import { Link, useParams, useLocation } from "react-router-dom";
import Poster from "../components/Poster";
import { Loader, ErrorMessage } from "../components/Message";
import { getMovie, hasValue } from "../api";

const FIELDS = ["Genre", "Director", "Actors", "Runtime", "Language", "Awards"];

export default function MovieDetails() {
  const { id } = useParams();
  const { state } = useLocation();
  const [movie, setMovie] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    setMovie(null); setError("");
    getMovie(id)
      .then((m) => !cancelled && setMovie(m))
      .catch(() => !cancelled && setError("We couldn't load this movie. Go back and try again."));
    window.scrollTo(0, 0);
    return () => { cancelled = true; };
  }, [id]);

  const back = <Link to={`/${state?.from || ""}`} className="back">← Back to search</Link>;

  if (error) return <>{back}<ErrorMessage>{error}</ErrorMessage></>;
  if (!movie) return <>{back}<Loader text="Loading movie details…" /></>;

  return (
    <>
      {back}
      <section className="details">
        <div className="details-poster"><Poster src={movie.Poster} title={movie.Title} /></div>
        <div className="details-info">
          <h1>{movie.Title}</h1>
          <p className="meta">
            <span>{movie.Year}</span>
            {hasValue(movie.imdbRating) && <span className="rating">★ {movie.imdbRating} IMDb</span>}
          </p>
          <p className="plot-full">{hasValue(movie.Plot) ? movie.Plot : "No plot summary available."}</p>
          <dl>
            {FIELDS.filter((k) => hasValue(movie[k])).map((k) => (
              <div key={k}><dt>{k}</dt><dd>{movie[k]}</dd></div>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
}