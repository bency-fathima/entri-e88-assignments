export default function Loading() {
  return (
    <div className="loading-state" role="status" aria-live="polite">
      <span className="spinner" />
      <span>Finding the good stuff…</span>
    </div>
  );
}
