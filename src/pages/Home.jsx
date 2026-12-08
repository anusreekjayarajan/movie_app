import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import SearchBar from "../components/SearchBar";
import MovieCard from "../components/MovieCard";
import { Loader, ErrorMessage, Info } from "../components/Message";
import { searchMovies } from "../api";

export default function Home() {
  const [params, setParams] = useSearchParams();
  const query = params.get("q") || "";
  const [movies, setMovies] = useState([]);
  const [status, setStatus] = useState("idle"); // idle | loading | done | error
  const [error, setError] = useState("");

  useEffect(() => {
    if (!query) { setStatus("idle"); setMovies([]); return; }
    let cancelled = false;
    setStatus("loading");
    searchMovies(query)
      .then((res) => { if (!cancelled) { setMovies(res); setStatus("done"); } })
      .catch((err) => {
        if (cancelled) return;
        setError(err instanceof TypeError ? "Network problem. Check your connection and try again." : err.message);
        setStatus("error");
      });
    return () => { cancelled = true; };
  }, [query]);

  return (
    <>
      <section className="hero">
        <h1>What are we watching tonight?</h1>
        <SearchBar initialValue={query} onSearch={(q) => setParams({ q })} disabled={status === "loading"} />
      </section>

      {status === "idle" && <Info>Type a title above to start exploring.</Info>}
      {status === "loading" && <Loader text="Finding movies…" />}
      {status === "error" && <ErrorMessage>{error}</ErrorMessage>}
      {status === "done" && movies.length === 0 && <Info>Movie not found. Try searching for another movie!</Info>}
      {status === "done" && movies.length > 0 && (
        <div className="grid">
          {movies.map((m) => <MovieCard key={m.imdbID} movie={m} />)}
        </div>
      )}
    </>
  );
}