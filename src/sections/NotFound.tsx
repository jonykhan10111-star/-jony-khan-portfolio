import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="not-found-section">
      <div className="not-found-content">
        <span className="not-found-code">404</span>

        <h1>Page Not Found</h1>

        <p>
          Sorry, the page you are looking for doesn't exist
          or has been moved.
        </p>

        <Link to="/" className="not-found-button">
          Back to Home <span>↗</span>
        </Link>
      </div>
    </section>
  );
}