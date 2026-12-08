import { Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import MovieDetails from "./pages/MovieDetails";

export default function App() {
  return (
    <>
      <header className="site-header">
        <Link to="/" className="logo">Movie Explorer</Link>
      </header>
      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/movie/:id" element={<MovieDetails />} />
          <Route path="*" element={<p className="message">Page not found. <Link to="/">Back to search</Link></p>} />
        </Routes>
      </main>
    </>
  );
}