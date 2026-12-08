import { hasValue } from "../api";

export default function Poster({ src, title }) {
  return hasValue(src) ? (
    <img src={src} alt={`${title} poster`} loading="lazy" />
  ) : (
    <div className="no-poster">{title}</div>
  );
}