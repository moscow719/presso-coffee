"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function Error({ error, reset }) {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production") {
      console.error("Presso error boundary:", error);
    }
  }, [error]);

  return (
    <section
      className="co-page"
      style={{
        minHeight: "75vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        padding: "2rem 1.25rem",
        gap: "1rem",
      }}
    >
      <div
        className="co-card"
        style={{
          maxWidth: "380px",
          width: "100%",
          padding: "2rem 1.5rem",
          borderRadius: "20px",
        }}
      >
        <p
          style={{
            fontSize: "0.85rem",
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            opacity: 0.7,
            marginBottom: "0.5rem",
          }}
        >
          Presso • Error
        </p>

        <h1
          style={{
            fontSize: "1.5rem",
            fontWeight: 700,
            marginBottom: "0.5rem",
          }}
        >
          Something went wrong
        </h1>

        <p
          style={{
            fontSize: "0.95rem",
            opacity: 0.8,
            lineHeight: 1.5,
            marginBottom: "1.5rem",
          }}
        >
          We couldn&apos;t complete your request right now. Your saved cart and order state remain safe.
        </p>

        <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
          <button
            type="button"
            onClick={() => reset()}
            className="co-btn co-btn-primary"
            style={{ width: "100%" }}
          >
            Try again
          </button>

          <Link
            href="/home"
            className="co-btn"
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              width: "100%",
              textDecoration: "none",
            }}
          >
            Back to Home
          </Link>
        </div>
      </div>
    </section>
  );
}