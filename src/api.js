const BASE = "https://www.omdbapi.com/";
const KEY = "af55e318";

async function request(params) {
  const qs = new URLSearchParams({ ...params, apikey: KEY });
  const res = await fetch(`${BASE}?${qs}`);
  if (!res.ok) throw new Error(`Request failed (${res.status}). Please try again.`);
  return res.json();
}

// Returns movies with rating + plot merged in (the search endpoint doesn't include them).
// Resolves to [] when nothing matches; throws on real API/network errors.
export async function searchMovies(title) {
  const data = await request({ s: title });
  if (data.Response === "False") {
    if (/not found/i.test(data.Error)) return [];
    throw new Error(data.Error || "Something went wrong with the movie service.");
  }
  const details = await Promise.all(
    data.Search.map((m) => request({ i: m.imdbID, plot: "short" }).catch(() => m))
  );
  return details;
}

export async function getMovie(id) {
  const data = await request({ i: id, plot: "full" });
  if (data.Response === "False") throw new Error(data.Error || "Movie not found.");
  return data;
}

export const hasValue = (v) => v && v !== "N/A";