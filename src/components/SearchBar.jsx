import { useState, useEffect } from "react";

export default function SearchBar({ initialValue = "", onSearch, disabled }) {
  const [value, setValue] = useState(initialValue);
  useEffect(() => setValue(initialValue), [initialValue]);

  const submit = (e) => {
    e.preventDefault();
    const q = value.trim();
    if (q) onSearch(q);
  };

  return (
    <form className="search" onSubmit={submit} role="search">
      <input
        type="search"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Search for a movie, e.g. Avengers"
        aria-label="Movie title"
      />
      <button type="submit" disabled={disabled || !value.trim()}>Search</button>
    </form>
  );
}