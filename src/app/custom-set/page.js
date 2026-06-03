export default function Home() {
  const cardStyle = {
    width: "260px",
    height: "260px",
    border: "1px solid rgba(255,255,255,0.25)",
    borderRadius: "16px",
    background: "rgba(0,0,0,0.65)",
    backdropFilter: "blur(10px)",
    padding: "20px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
  };

  const browseBtn = {
    marginTop: "15px",
    padding: "10px 24px",
    background: "linear-gradient(45deg, #ffd84d, #ffb300)",
    color: "black",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "bold",
  };

  return (
    <main
      style={{
        minHeight: "100vh",
        background:
          "radial-gradient(circle at center, #8a3f08 0%, #281107 45%, #000 100%)",
        color: "white",
        textAlign: "center",
        paddingTop: "90px",
        fontFamily: "Arial",
      }}
    >
      {/* LOGO */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: "14px",
          marginBottom: "60px",
          filter: "drop-shadow(0 0 22px rgba(255,180,0,0.75))",
        }}
      >
        <svg width="130" height="130" viewBox="0 0 120 120">
          <circle
            cx="55"
            cy="55"
            r="42"
            fill="none"
            stroke="#fff2c2"
            strokeWidth="8"
          />
          <circle
            cx="55"
            cy="55"
            r="25"
            fill="none"
            stroke="#fff2c2"
            strokeWidth="7"
          />
          <path
            d="M35 78 C55 95, 85 88, 95 65"
            fill="none"
            stroke="#ffd24a"
            strokeWidth="9"
            strokeDasharray="9 7"
          />
          <rect x="78" y="82" width="16" height="11" fill="#ffd24a" />
          <rect x="98" y="82" width="16" height="11" fill="#ffd24a" />
        </svg>

        <h1
          style={{
            fontSize: "58px",
            margin: 0,
            fontWeight: "900",
            color: "white",
            letterSpacing: "-1px",
          }}
        >
          CinRental
        </h1>
      </div>

      <h2
        style={{
          fontSize: "42px",
          letterSpacing: "8px",
          marginBottom: "15px",
          fontWeight: "400",
        }}
      >
        EQUIPMENT RENTALS
      </h2>

      <p style={{ opacity: 0.9, fontSize: "18px" }}>
        Professional cinema gear for serious creators.
      </p>

      <div
        style={{
          marginTop: "65px",
          display: "flex",
          justifyContent: "center",
          gap: "28px",
          flexWrap: "wrap",
        }}
      >
        {[
          ["🎥", "CAMERAS", "RED, ARRI, Sony FX"],
          ["🔍", "LENSES", "Cooke, Zeiss, Sigma Cine"],
          ["💡", "LIGHTING", "Aputure, ARRI SkyPanel"],
          ["🛠", "GRIP", "C-stands, flags, rigs"],
        ].map(([icon, title, desc]) => (
          <div key={title} style={cardStyle}>
            <div style={{ fontSize: "42px" }}>{icon}</div>
            <h3 style={{ margin: "18px 0 10px", fontSize: "22px" }}>{title}</h3>
            <p style={{ opacity: 0.85 }}>{desc}</p>
            <button style={browseBtn}>BROWSE</button>
          </div>
        ))}
      </div>

      <p style={{ marginTop: "55px", opacity: 0.75, fontSize: "16px" }}>
        All rental gear is meticulously maintained, reliable, and ready for your next shoot.
      </p>
    </main>
  );
}