import Link from "next/link";

export default function NotFound() {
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
          404 • Presso
        </p>

        <h1
          style={{
            fontSize: "1.5rem",
            fontWeight: 700,
            marginBottom: "0.5rem",
          }}
        >
          Page not found
        </h1>

        <p
          style={{
            fontSize: "0.95rem",
            opacity: 0.8,
            lineHeight: 1.5,
            marginBottom: "1.5rem",
          }}
        >
          The drink, order, or page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>

        <Link
          href="/home"
          className="co-btn co-btn-primary"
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
    </section>
  );
}