import React, { useEffect } from "react";
import hCoin from "../assets/icons/hcoin.png";
import tCoin from "../assets/icons/tcoin.png";
import orIcon from "../assets/icons/ors.png";

const fmt = (n) => (Number(n) || 0).toLocaleString();

export default function CoinflipViewModal({ flip, onClose }) {
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => (document.body.style.overflow = "auto");
  }, []);

  const creatorCoin = flip.creator.choice === "H" ? hCoin : tCoin;
  const opponentCoin = flip.creator.choice === "H" ? tCoin : hCoin;
  const hasOpponent = !!flip.opponent;

  const creatorAmt = Number(flip.creator?.amount) || 0;
  const opponentAmt = Number(flip.opponent?.amount) || 0;
  const total = creatorAmt + opponentAmt;

  const creatorPercent =
    total > 0 ? ((creatorAmt / total) * 100).toFixed(2) : "100.00";
  const opponentPercent =
    total > 0 ? ((opponentAmt / total) * 100).toFixed(2) : "0.00";

  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.8)",
        backdropFilter: "blur(8px)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 3000,
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: "960px",
          background: "#0d111d",
          borderRadius: "16px",
          border: "1px solid rgba(255,255,255,0.05)",
          boxShadow: "0 10px 40px rgba(0,0,0,0.6)",
          color: "#fff",
          fontFamily: "Poppins, sans-serif",
          padding: "48px 32px 40px 32px",
          textAlign: "center",
          position: "relative",
        }}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          style={{
            position: "absolute",
            top: "18px",
            right: "18px",
            width: "36px",
            height: "36px",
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

        {/* Header */}
        <h2 style={{ fontSize: "24px", fontWeight: "700", marginBottom: "6px" }}>
          {hasOpponent ? "Coinflip Match" : "Waiting for Opponent"}
        </h2>
        <p style={{ color: "#777", fontSize: "13px", marginBottom: "32px" }}>
          #{flip.id.toString().slice(-6)}
        </p>

        {/* --- Avatars + Coin --- */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "120px",
            marginBottom: "30px",
          }}
        >
          {/* Creator */}
          <div style={{ textAlign: "center" }}>
            <div
              style={{
                position: "relative",
                display: "inline-block",
                boxShadow: "0 0 20px rgba(78,161,255,0.3)",
                borderRadius: "50%",
              }}
            >
              <img
                src={flip.creator.avatar}
                alt="creator"
                style={{
                  width: "105px",
                  height: "105px",
                  borderRadius: "50%",
                  border: "2px solid rgba(255,255,255,0.15)",
                  background: "#1a1f2f",
                }}
              />
              <img
                src={creatorCoin}
                alt="coin"
                style={{
                  position: "absolute",
                  top: "-10px",
                  right: "-10px",
                  width: "32px",
                }}
              />
            </div>
            <h4 style={{ marginTop: "10px", fontWeight: "600" }}>
              {flip.creator.name}
            </h4>
          </div>

          {/* Center Coin */}
          <div>
            <img
              src={flip.creator.choice === "H" ? hCoin : tCoin}
              alt="center coin"
              style={{
                width: "95px",
                height: "95px",
                filter: "drop-shadow(0 0 10px rgba(255,255,255,0.4))",
              }}
            />
          </div>

          {/* Opponent */}
          <div style={{ textAlign: "center" }}>
            {hasOpponent ? (
              <>
                <div
                  style={{
                    position: "relative",
                    display: "inline-block",
                    boxShadow: "0 0 20px rgba(255,70,70,0.25)",
                    borderRadius: "50%",
                  }}
                >
                  <img
                    src={flip.opponent.avatar}
                    alt="opponent"
                    style={{
                      width: "105px",
                      height: "105px",
                      borderRadius: "50%",
                      border: "2px solid rgba(255,255,255,0.15)",
                      background: "#1a1f2f",
                    }}
                  />
                  <img
                    src={opponentCoin}
                    alt="coin"
                    style={{
                      position: "absolute",
                      top: "-10px",
                      right: "-10px",
                      width: "32px",
                    }}
                  />
                </div>
                <h4 style={{ marginTop: "10px", fontWeight: "600" }}>
                  {flip.opponent.name}
                </h4>
              </>
            ) : (
              <h4 style={{ color: "#777" }}>Waiting...</h4>
            )}
          </div>
        </div>

        {/* --- Amount Box Section --- */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "40px",
            marginBottom: "30px",
          }}
        >
          {/* Creator Box */}
          <div
            style={{
              width: "42%",
              background: "#141b2b",
              borderRadius: "10px",
              padding: "14px 18px",
              border: "1px solid rgba(255,255,255,0.06)",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <div
              style={{
                color: "#4ea1ff",
                fontWeight: "700",
                fontSize: "17px",
                display: "flex",
                alignItems: "center",
                gap: "6px",
              }}
            >
              <img src={orIcon} alt="OR$" style={{ width: "22px" }} />
              R${fmt(creatorAmt)}
            </div>
            <div
              style={{
                color: "#57b3ff",
                fontWeight: "600",
                fontSize: "15px",
              }}
            >
              {creatorPercent}%
            </div>
          </div>

          {/* Opponent Box */}
          <div
            style={{
              width: "42%",
              background: "#141b2b",
              borderRadius: "10px",
              padding: "14px 18px",
              border: "1px solid rgba(255,255,255,0.06)",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              opacity: hasOpponent ? 1 : 0.4,
            }}
          >
            <div
              style={{
                color: "#4ea1ff",
                fontWeight: "700",
                fontSize: "17px",
                display: "flex",
                alignItems: "center",
                gap: "6px",
              }}
            >
              <img src={orIcon} alt="OR$" style={{ width: "22px" }} />
              R${fmt(opponentAmt)}
            </div>
            <div
              style={{
                color: "#57b3ff",
                fontWeight: "600",
                fontSize: "15px",
              }}
            >
              {opponentPercent}%
            </div>
          </div>
        </div>

        {/* --- Item Placeholder Boxes --- */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "40px",
          }}
        >
          <div
            style={{
              background: "#141b2b",
              borderRadius: "10px",
              height: "85px",
              width: "42%",
              border: "1px solid rgba(255,255,255,0.06)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#444",
            }}
          >
            —
          </div>

          <div
            style={{
              background: "#141b2b",
              borderRadius: "10px",
              height: "85px",
              width: "42%",
              border: "1px solid rgba(255,255,255,0.06)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#444",
              opacity: hasOpponent ? 1 : 0.4,
            }}
          >
            —
          </div>
        </div>
      </div>
    </div>
  );
}
