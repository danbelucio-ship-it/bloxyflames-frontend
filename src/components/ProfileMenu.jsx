import React, { useState } from "react";
import { useCoinflip } from "../context/CoinflipContext";

// Temporary fallback avatar
const defaultAvatar = "https://ui-avatars.com/api/?background=0D8ABC&color=fff&name=B";

export function ProfileMenu({ onLoginClick }) {
  const { user } = useCoinflip() || {};
  const [open, setOpen] = useState(false);
  const isLoggedIn = user?.isVerified;

  if (!isLoggedIn) {
    return (
      <button
        onClick={onLoginClick}
        style={{
          background: "linear-gradient(90deg, #ffb703, #ff7a00)",
          color: "#0c0f1a",
          fontWeight: 800,
          border: 0,
          borderRadius: 10,
          padding: "8px 16px",
          cursor: "pointer",
        }}
      >
        Login
      </button>
    );
  }

  // ✅ Once logged in, show avatar and dropdown
  const avatar = user.avatar || defaultAvatar;

  return (
    <div style={{ position: "relative" }}>
      <button
        onClick={() => setOpen((v) => !v)}
        style={{ background: "transparent", border: 0, cursor: "pointer" }}
      >
        <img
          src={avatar}
          alt="avatar"
          style={{
            width: 36,
            height: 36,
            borderRadius: "50%",
            border: "2px solid rgba(255,255,255,0.2)",
          }}
        />
      </button>

      {open && (
        <div
          style={{
            position: "absolute",
            right: 0,
            marginTop: 8,
            width: 200,
            background: "#15182a",
            border: "1px solid rgba(255,255,255,0.08)",
            borderRadius: 12,
            padding: 8,
            color: "#fff",
            boxShadow: "0 8px 24px rgba(0,0,0,0.45)",
          }}
        >
          <MenuItem label="Inventory" onClick={() => alert("Inventory (soon)")} />
          <MenuItem label="Profile" onClick={() => alert("Profile (soon)")} />
          <MenuItem label="Logout" onClick={() => alert("Logout (later)")} />
        </div>
      )}
    </div>
  );
}

function MenuItem({ label, onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        width: "100%",
        textAlign: "left",
        background: "transparent",
        border: 0,
        color: "#fff",
        padding: "10px 12px",
        borderRadius: 10,
        cursor: "pointer",
      }}
      onMouseEnter={(e) => (e.currentTarget.style.background = "#0f1220")}
      onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
    >
      {label}
    </button>
  );
}
