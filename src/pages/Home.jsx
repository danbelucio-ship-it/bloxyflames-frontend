import React from "react";

export default function Home() {
  return (
    <main
      style={{
        flex: 1,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        backgroundColor: "#0b0f1d",
        color: "white",
        fontFamily: "Poppins, sans-serif",
        minHeight: "calc(100vh - 85px)", // minus navbar height
      }}
    >
      {/* 🧨 Hero Section */}
      <div>
        <h2
          style={{
            fontSize: "40px",
            marginBottom: "20px",
            color: "#ffffff",
          }}
        >
          Welcome to{" "}
          <span style={{ color: "#ff6600" }}>
            BloxyFlames
          </span>
        </h2>

        <p
          style={{
            color: "#bbb",
            fontSize: "18px",
            marginBottom: "40px",
            maxWidth: "600px",
          }}
        >
          The hottest way to play, flip, and win gems.
        </p>

        <button
          style={{
            background: "linear-gradient(90deg, #ff6600 0%, #ff944d 100%)",
            color: "#fff",
            border: "none",
            borderRadius: "10px",
            padding: "16px 40px",
            fontSize: "18px",
            fontWeight: "600",
            cursor: "pointer",
            boxShadow: "0 0 15px rgba(255,100,0,0.5)",
            transition: "transform 0.2s, box-shadow 0.3s",
          }}
          onMouseOver={(e) => {
            e.target.style.transform = "scale(1.05)";
            e.target.style.boxShadow = "0 0 25px rgba(255,120,0,0.8)";
          }}
          onMouseOut={(e) => {
            e.target.style.transform = "scale(1)";
            e.target.style.boxShadow = "0 0 15px rgba(255,100,0,0.5)";
          }}
        >
          Play Coinflip 🔥
        </button>
      </div>
    </main>
  );
}
