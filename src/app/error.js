"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function Error({ error, reset }) {
  useEffect(() => {
    console.error("Website error:", error);
  }, [error]);

  return (
    <main className="system-page container">
      <div className="system-content">
        <span className="system-code">!</span>

        <h1>Something Went Wrong</h1>

        <p className="text-secondary">
          An unexpected error occurred. You can try again or return to the
          homepage.
        </p>

        <div className="error-actions">
          <button
            type="button"
            className="btn-primary"
            onClick={() => reset()}
          >
            Try Again
          </button>

          <Link href="/" className="btn-secondary">
            Back to Homepage
          </Link>
        </div>
      </div>
    </main>
  );
}
