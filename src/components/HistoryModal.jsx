import React from "react";

export default function HistoryModal({ onClose }) {
  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        backgroundColor: "rgba(0,0,0,0.6)",
        backdropFilter: "blur(3px)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 1000,
      }}
      onClick={onClose}
    >
      {/* 🔶 Outer box */}
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: "750px",
          height: "420px",
          background: "#0e111b",
          borderRadius: "12px",
          border: "1px solid rgba(255,255,255,0.05)",
          boxShadow: "0 0 25px rgba(255,100,0,0.08)",
          color: "#fff",
          fontFamily: "Poppins, sans-serif",
          position: "relative",
          overflow: "hidden",
          padding: "25px",
        }}
      >
        {/* 🔹 Close Button */}
        <button
          onClick={onClose}
          style={{
            position: "absolute",
            top: "16px",
            right: "16px",
            width: "32px",
            height: "32px",
            borderRadius: "50%",
            border: "none",
            background: "rgba(255,255,255,0.08)",
            color: "#fff",
            fontSize: "16px",
            cursor: "pointer",
            transition: "all 0.2s ease",
          }}
          onMouseEnter={(e) =>
            (e.currentTarget.style.background = "rgba(255,255,255,0.18)")
          }
          onMouseLeave={(e) =>
            (e.currentTarget.style.background = "rgba(255,255,255,0.08)")
          }
        >
          ✕
        </button>

        {/* 🔹 Header */}
        <h2
          style={{
            fontWeight: "700",
            fontSize: "20px",
            margin: "0 0 20px 0",
            color: "#fff",
          }}
        >
          COINFLIPS
        </h2>

        {/* 🔹 Loading Spinner */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            height: "300px",
          }}
        >
          <div
            style={{
              width: "50px",
              height: "50px",
              border: "4px solid rgba(255,255,255,0.05)",
              borderTop: "4px solid #ff7a00",
              borderRadius: "50%",
              animation: "spin 1s linear infinite",
            }}
          />
        </div>

        {/* Animation */}
        <style>
          {`
            @keyframes spin {
              0% { transform: rotate(0deg); }
              100% { transform: rotate(360deg); }
            }
          `}
        </style>
      </div>
    </div>
  );
}
