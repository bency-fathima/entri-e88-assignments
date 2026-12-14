import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="section empty-cart">
      <span className="eyebrow">404 — WRONG TURN</span>
      <h1>This page wandered off.</h1>
      <p>Let's get you back to the good stuff.</p>
      <Link to="/" className="button button-dark">Back home</Link>
    </section>
  );
}
