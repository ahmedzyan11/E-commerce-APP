import { Link } from "react-router-dom";

export default function Notfound() {
  return (
    <div className="container text-center py-5">
      <h1 className="display-1 fw-bold text-info">404</h1>
      <h3>Page Not Found</h3>
      <p className="text-muted">
        Sorry, the page you're looking for doesn't exist.
      </p>

      <Link to="/" className="btn btn-info text-white mt-3">
        Back To Home
      </Link>
    </div>
  );
}