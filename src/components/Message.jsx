export function Loader({ text = "Loading…" }) {
  return (
    <div className="message" role="status">
      <span className="spinner" aria-hidden="true" /> {text}
    </div>
  );
}

export function ErrorMessage({ children }) {
  return <div className="message error" role="alert">{children}</div>;
}

export function Info({ children }) {
  return <div className="message">{children}</div>;
}