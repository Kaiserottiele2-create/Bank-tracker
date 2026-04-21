export default function Home() {
  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#f4f6f9",
        fontFamily: "Arial",
      }}
    >
      <div
        style={{
          background: "white",
          padding: "40px",
          borderRadius: "12px",
          boxShadow: "0 8px 25px rgba(0,0,0,0.1)",
          textAlign: "center",
          width: "400px",
        }}
      >
        <h1 style={{ marginBottom: "10px", color: "#0a2a66" }}>
          Bank of <span style={{ color: "#e31837" }}>America</span>
        </h1>

        <p style={{ color: "#555", marginBottom: "30px" }}>
          Secure Transfer Tracking
        </p>

        <a href="/track" style={{ textDecoration: "none" }}>
          <div
            style={{
              background: "#0a2a66",
              color: "white",
              padding: "15px",
              borderRadius: "8px",
              fontWeight: "bold",
              cursor: "pointer",
            }}
          >
            Go to Transfer Tracking →
          </div>
        </a>
      </div>
    </main>
  );
}