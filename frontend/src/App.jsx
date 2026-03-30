import React, { useEffect, useState } from "react";

export default function App() {
  const [updates, setUpdates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("http://127.0.0.1:8000/updates/")
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to fetch updates");
        }
        return res.json();
      })
      .then((data) => {
        setUpdates(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#0B0F14",
        color: "white",
        fontFamily: "Arial, sans-serif",
        padding: "60px 24px",
      }}
    >
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <nav
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "80px",
          }}
        >
          <div style={{ fontSize: "24px", fontWeight: "700" }}>Lexara</div>
          <div style={{ display: "flex", gap: "24px", color: "#b0b7c3" }}>
            <span>Product</span>
            <span>Pricing</span>
            <span>Contact</span>
          </div>
        </nav>

        <section style={{ marginBottom: "60px" }}>
          <h1 style={{ fontSize: "48px", lineHeight: "1.1", marginBottom: "20px" }}>
            Know what changed in the law — before it costs you.
          </h1>
          <p style={{ fontSize: "18px", color: "#b0b7c3", marginBottom: "28px" }}>
            Lexara scans Australian legislation and translates updates into clear,
            actionable insights for your business.
          </p>
        </section>

        <section
          style={{
            backgroundColor: "rgba(255,255,255,0.04)",
            border: "1px solid rgba(255,255,255,0.08)",
            borderRadius: "16px",
            padding: "24px",
          }}
        >
          <h2 style={{ fontSize: "28px", marginBottom: "20px" }}>Latest Updates</h2>

          {loading && <p style={{ color: "#b0b7c3" }}>Loading updates...</p>}

          {error && <p style={{ color: "#ef4444" }}>Error: {error}</p>}

          {!loading && !error && updates.length === 0 && (
            <p style={{ color: "#b0b7c3" }}>No updates found.</p>
          )}

          {!loading &&
            !error &&
            updates.map((update) => (
              <div
                key={update.id}
                style={{
                  backgroundColor: "rgba(255,255,255,0.04)",
                  borderLeft: "4px solid #2563eb",
                  borderRadius: "10px",
                  padding: "16px",
                  marginBottom: "16px",
                }}
              >
                <h3 style={{ margin: "0 0 8px 0" }}>{update.title}</h3>
                <p style={{ color: "#b0b7c3", margin: "0 0 8px 0" }}>
                  <strong>Jurisdiction:</strong> {update.jurisdiction}
                </p>
                <p style={{ color: "#b0b7c3", margin: "0 0 8px 0" }}>
                  <strong>Risk Level:</strong> {update.risk_level || "N/A"}
                </p>
                <p style={{ margin: "0 0 8px 0" }}>
                  {update.summary || "No summary available."}
                </p>
                {update.source_url && (
                  <a
                    href={update.source_url}
                    target="_blank"
                    rel="noreferrer"
                    style={{ color: "#60a5fa" }}
                  >
                    View source
                  </a>
                )}
              </div>
            ))}
        </section>
      </div>
    </div>
  );
}