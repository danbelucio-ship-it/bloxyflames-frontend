import React from "react";

export default function WalletModal({ onClose, onDeposit }) {
  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        backgroundColor: "rgba(0,0,0,0.6)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 1000,
      }}
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          backgroundColor: "#141726",
          borderRadius: "14px",
          width: "950px",
          minHeight: "560px",
          boxShadow: "0 0 30px rgba(0,0,0,0.4)",
          color: "white",
          position: "relative",
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
        }}
      >
        {/* 🔹 Header */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "20px 28px",
            borderBottom: "1px solid rgba(255,255,255,0.1)",
          }}
        >
          <h2 style={{ fontSize: "1.3rem", fontWeight: "700" }}>Wallet</h2>
          <button
            onClick={onClose}
            style={{
              background: "transparent",
              border: "none",
              color: "rgba(255,255,255,0.5)",
              fontSize: "22px",
              cursor: "pointer",
              transition: "color 0.2s ease",
            }}
            onMouseOver={(e) => (e.target.style.color = "#ff944d")}
            onMouseOut={(e) => (e.target.style.color = "rgba(255,255,255,0.5)")}
          >
            ✕
          </button>
        </div>

        {/* 🔹 Toolbar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "16px 28px",
            borderBottom: "1px solid rgba(255,255,255,0.05)",
          }}
        >
          {/* Search */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              backgroundColor: "#0e101c",
              borderRadius: "8px",
              padding: "8px 12px",
              width: "260px",
              border: "1px solid rgba(255,255,255,0.08)",
            }}
          >
            <input
              type="text"
              placeholder="Search for an item..."
              style={{
                background: "transparent",
                border: "none",
                outline: "none",
                color: "white",
                width: "100%",
                fontSize: "14px",
              }}
            />
          </div>

          {/* Sorting + Filter */}
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <select
              style={{
                backgroundColor: "#0e101c",
                border: "1px solid rgba(255,255,255,0.08)",
                color: "white",
                borderRadius: "8px",
                padding: "8px 12px",
                cursor: "pointer",
              }}
              defaultValue="Highest to Lowest"
            >
              <option>Highest to Lowest</option>
              <option>Lowest to Highest</option>
            </select>

            {/* 🔒 Fixed dropdown */}
            <select
              style={{
                backgroundColor: "#0e101c",
                border: "1px solid rgba(255,255,255,0.08)",
                color: "white",
                borderRadius: "8px",
                padding: "8px 12px",
                cursor: "not-allowed",
              }}
              value="PS99"
              disabled
            >
              <option>PS99</option>
            </select>
          </div>
        </div>

        {/* 🔹 Empty Grid Section */}
        <div
          style={{
            flex: 1,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            color: "rgba(255,255,255,0.45)",
            fontSize: "0.95rem",
          }}
        >
          <div style={{ textAlign: "center" }}>
            <p>No items found in your wallet.</p>
            <button
              onClick={onDeposit}
              style={{
                marginTop: "12px",
                background: "linear-gradient(90deg, #ff6600 0%, #ff944d 100%)", // 🔸 updated color to match BloxyFlames theme
                border: "none",
                padding: "10px 24px",
                borderRadius: "10px",
                color: "#fff",
                fontSize: "0.95rem",
                fontWeight: "600",
                cursor: "pointer",
                boxShadow: "0 0 10px rgba(255,120,0,0.4)",
                transition: "transform 0.2s ease",
              }}
              onMouseOver={(e) => (e.target.style.transform = "scale(1.05)")}
              onMouseOut={(e) => (e.target.style.transform = "scale(1)")}
            >
              Deposit
            </button>
          </div>
        </div>

        {/* 🔹 Footer Actions */}
        <div
          style={{
            display: "flex",
            justifyContent: "flex-end",
            alignItems: "center",
            gap: "12px",
            padding: "16px 28px",
            borderTop: "1px solid rgba(255,255,255,0.1)",
            backgroundColor: "#11131d",
          }}
        >
          <button
            style={{
              backgroundColor: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(255,255,255,0.08)",
              color: "#fff",
              borderRadius: "8px",
              padding: "8px 16px",
              fontSize: "14px",
              fontWeight: "600",
              cursor: "pointer",
            }}
          >
            Select all
          </button>
          <button
            style={{
              backgroundColor: "#1a1f2a",
              color: "#fff",
              border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: "8px",
              padding: "8px 16px",
              fontSize: "14px",
              fontWeight: "600",
              cursor: "pointer",
              opacity: 0.5,
            }}
            disabled
          >
            Withdraw R$0
          </button>
        </div>
      </div>
    </div>
  );
}
