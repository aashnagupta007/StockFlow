import React from 'react'
import { Link } from "react-router-dom";

function PageNotFound() {
  return (
    <div className="container text-center py-5">
      <h1
        className="fw-bold"
        style={{ fontSize: "6rem" }}
      >
        404
      </h1>

      <h3 className="fw-bold mt-3">
        Oops! Page not found.
      </h3>

      <p className="text-muted mt-3">
        The page you're looking for doesn't exist.
      </p>

      <Link to="/" className="btn btn-primary px-4 mt-3">
        Go Back Home
      </Link>
    </div>
  );
}

export default PageNotFound;