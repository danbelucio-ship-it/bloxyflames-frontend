import React, { useState, useEffect } from "react";
import { randomPhrase } from "../utils/phrase";

export default function LoginModal({ onClose }) {
  const [phrase, setPhrase] = useState("");
  const [username, setUsername] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setPhrase(randomPhrase());
  }, []);

  const handleLink = async () => {
    if (!username.trim()) return alert("Please enter your Roblox username.");
    setLoading(true);

    try {
      // ✅ Call backend using environment variable
      const res = await fetch(
        `${import.meta.env.VITE_API_URL}/auth/link`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ username, phrase }),
        }
      );

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to link account.");

      alert("✅ Account linked successfully!");
      onClose();
    } catch (err) {
      console.error(err);
      alert(`❌ ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.6)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 1000,
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: 480,
          background: "linear-gradient(180deg, #1d2133 0%, #15182a 100%)",
          border: "1px solid rgba(255,255,255,0.06)",
          borderRadius: 14,
          boxShadow: "0 10px 30px rgba(0,0,0,0.35)",
          padding: 20,
          color: "white",
        }}
      >
        <h2 style={{ marginBottom: 10 }}>Link Your Roblox Account</h2>

        <p style={{ color: "rgba(255,255,255,0.7)", fontSize: 14 }}>
          Paste this phrase into your Roblox <em>About Me</em>, then enter your
          Roblox username below to verify and link your account.
        </p>

        {/* Phrase display */}
        <div
          style={{
            background: "#0c0f1a",
            border: "1px dashed rgba(255,255,255,0.12)",
            borderRadius: 10,
            padding: 12,
            fontFamily: "monospace",
            marginBottom: 12,
          }}
        >
          {phrase}
        </div>

        {/* Phrase buttons */}
        <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
          <button
            onClick={() => navigator.clipboard.writeText(phrase)}
            style={{
              background: "linear-gradient(90deg, #ffb703, #ff7a00)",
              border: 0,
              color: "#0c0f1a",
              fontWeight: 800,
              borderRadius: 10,
              padding: "10px 14px",
              cursor: "pointer",
            }}
          >
            Copy Phrase
          </button>
          <button
            onClick={() => setPhrase(randomPhrase())}
            style={{
              background: "#0f1220",
              color: "#fff",
              border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: 10,
              padding: "10px 14px",
              cursor: "pointer",
            }}
          >
            New Phrase
          </button>
        </div>

        {/* Username input */}
        <label
          style={{
            display: "block",
            fontSize: 13,
            color: "rgba(255,255,255,0.7)",
            marginBottom: 6,
          }}
        >
          Roblox Username
        </label>
        <input
          type="text"
          placeholder="Example: DanBelucio"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          style={{
            width: "100%",
            background: "#0c0f1a",
            color: "white",
            border: "1px solid rgba(255,255,255,0.12)",
            borderRadius: 8,
            padding: "10px 12px",
            marginBottom: 8,
            fontSize: 15,
          }}
        />

        {/* Footer buttons */}
        <div
          style={{
            marginTop: 12,
            display: "flex",
            justifyContent: "flex-end",
            gap: 10,
          }}
        >
          <button
            onClick={onClose}
            style={{
              background: "transparent",
              border: "1px solid rgba(255,255,255,0.12)",
              color: "#fff",
              borderRadius: 10,
              padding: "10px 14px",
              cursor: "pointer",
            }}
          >
            Cancel
          </button>
          <button
            onClick={handleLink}
            disabled={loading}
            style={{
              background: "linear-gradient(90deg, #ffb703, #ff7a00)",
              border: 0,
              color: "#0c0f1a",
              fontWeight: 800,
              borderRadius: 10,
              padding: "10px 14px",
              cursor: "pointer",
              opacity: loading ? 0.6 : 1,
            }}
          >
            {loading ? "Linking..." : "Link Account"}
          </button>
        </div>
      </div>
    </div>
  );
}
