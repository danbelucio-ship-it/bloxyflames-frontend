import React from "react";

export default function Home({ setActivePage }) {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0d111d",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        color: "#fff",
        fontFamily: "Poppins, sans-serif",
        textAlign: "center",
      }}
    >
      {/* 🔥 Top Text */}
      <h1
        style={{
          fontSize: "44px",
          fontWeight: "700",
          marginBottom: "12px",
        }}
      >
        Welcome to <span style={{ color: "#ff7a00" }}>BloxyFlames</span>
      </h1>

      {/* 🔹 Tagline */}
      <p
        style={{
          color: "rgba(255,255,255,0.7)",
          fontSize: "18px",
          marginBottom: "36px",
          maxWidth: "600px",
          lineHeight: "1.6",
        }}
      >
        The hottest way to flip pets, gems, and dominate the leaderboard.{" "}
        <span style={{ color: "#ff7a00", fontWeight: "600" }}>Flip PS99 now 🔥</span>
      </p>

      {/* 🔸 Button */}
      <button
        onClick={() => setActivePage("Coinflip")}
        style={{
          background: "linear-gradient(90deg, #ff7a00, #ff9c33)",
          color: "#fff",
          border: "none",
          borderRadius: "10px",
          padding: "14px 40px",
          fontSize: "18px",
          fontWeight: "700",
          cursor: "pointer",
          boxShadow: "0 0 25px rgba(255,122,0,0.4)",
          transition: "0.25s",
        }}
        onMouseEnter={(e) =>
          (e.currentTarget.style.boxShadow = "0 0 40px rgba(255,122,0,0.8)")
        }
        onMouseLeave={(e) =>
          (e.currentTarget.style.boxShadow = "0 0 25px rgba(255,122,0,0.4)")
        }
      >
        Play Coinflip 🔥
      </button>
    </div>
  );
}
