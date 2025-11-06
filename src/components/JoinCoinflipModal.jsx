import React, { useEffect } from "react";
import orIcon from "../assets/icons/ors.png";
import robloxIcon from "../assets/icons/roblox.png";
import hCoin from "../assets/icons/hcoin.png";
import tCoin from "../assets/icons/tcoin.png";
import { useCoinflip } from "../context/CoinflipContext";
import { mockUser } from "../data/mockData";

export default function JoinCoinflipModal({ flip, onClose }) {
  const { joinFlip } = useCoinflip();

  useEffect(() => {
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => (document.body.style.overflow = original);
  }, []);

  const creatorCoin = flip.creator.choice === "H" ? hCoin : tCoin;
  const opponentCoin = flip.creator.choice === "H" ? tCoin : hCoin;
  const minJoin = Math.round(flip.totalValue * 0.9);
  const maxJoin = Math.round(flip.totalValue * 1.1);

  const handleJoin = () => {
    if (flip.opponent) return;
    joinFlip(flip.id, mockUser, flip.totalValue / 2);
    onClose();
  };

  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.6)",
        backdropFilter: "blur(3px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 1000,
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: "880px",
          background: "#0d111d",
          borderRadius: "14px",
          border: "1px solid rgba(255,122,0,0.25)",
          padding: "24px",
          boxShadow: "0 10px 40px rgba(0,0,0,0.6)",
          position: "relative",
          color: "#fff",
          fontFamily: "Poppins, sans-serif",
        }}
      >
        <button
          onClick={onClose}
          style={{
            position: "absolute",
            top: "18px",
            right: "18px",
            width: "32px",
            height: "32px",
            borderRadius: "50%",
            border: "none",
            background: "#e1524a",
            color: "#fff",
            fontSize: "18px",
            cursor: "pointer",
            fontWeight: "700",
          }}
        >
          ✕
        </button>

        <div
          style={{
            background: "#151a29",
            borderRadius: "12px",
            border: "1px solid rgba(255,255,255,0.08)",
            height: "400px",
            padding: "20px",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <div style={{ textAlign: "center" }}>
            <h3>No items!</h3>
            <p style={{ color: "rgba(255,255,255,0.6)" }}>
              No items were found…
            </p>
            <button
              style={{
                background: "#ff7a00",
                color: "#fff",
                border: "none",
                borderRadius: "8px",
                padding: "8px 18px",
                fontWeight: "600",
                cursor: "pointer",
              }}
            >
              Deposit
            </button>
          </div>
          <div
            style={{
              position: "absolute",
              bottom: "20px",
              left: "20px",
              color: "#bbb",
              fontWeight: "600",
              fontSize: "14px",
            }}
          >
            {minJoin.toLocaleString()} – {maxJoin.toLocaleString()} R$
          </div>
        </div>

        <div
          style={{
            marginTop: "20px",
            display: "flex",
            justifyContent: "flex-end",
          }}
        >
          <button
            onClick={handleJoin}
            style={{
              background: "#007bff",
              color: "#fff",
              border: "none",
              borderRadius: "8px",
              padding: "10px 22px",
              fontWeight: "700",
              cursor: "pointer",
              transition: "0.2s",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.background = "#005fcc")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.background = "#007bff")
            }
          >
            Join {Math.round(flip.totalValue / 2)} R$
          </button>
        </div>
      </div>
    </div>
  );
}
