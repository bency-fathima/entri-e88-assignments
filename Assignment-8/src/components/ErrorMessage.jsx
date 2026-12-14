export default function ErrorMessage({ message = "We couldn't load the products right now." }) {
  return (
    <div className="error-state" role="alert">
      <strong>Something went wrong</strong>
      <p>{message}</p>
      <p className="muted">Please check your connection and try again.</p>
    </div>
  );
}
