import React, { useEffect } from "react";
import hCoin from "../assets/icons/hcoin.png";
import tCoin from "../assets/icons/tcoin.png";
import orIcon from "../assets/icons/ors.png";

const fmt = (n) => (Number(n) || 0).toLocaleString();

export default function CoinflipMatchModal({ flip, onClose }) {
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => (document.body.style.overflow = "auto");
  }, []);

  const creatorCoin = flip.creator.choice === "H" ? hCoin : tCoin;
  const opponentCoin = flip.creator.choice === "H" ? tCoin : hCoin;

  const creatorAmt = Number(flip.creator?.amount) || 0;
  const opponentAmt = Number(flip.opponent?.amount) || 0;
  const total = creatorAmt + opponentAmt;

  const creatorPercent =
    total > 0 ? ((creatorAmt / total) * 100).toFixed(2) : "100.00";
  const opponentPercent =
    total > 0 ? ((opponentAmt / total) * 100).toFixed(2) : "0.00";

  const hasOpponent = !!flip.opponent;

  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.8)",
        backdropFilter: "blur(6px)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 2000,
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: "940px",
          background: "#0d111d",
          borderRadius: "14px",
          border: "1px solid rgba(255,255,255,0.06)",
          boxShadow: "0 10px 40px rgba(0,0,0,0.7)",
          color: "#fff",
          fontFamily: "Poppins, sans-serif",
          padding: "40px 28px",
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
        <p style={{ color: "#777", fontSize: "13px", marginBottom: "26px" }}>
          #{flip.id.toString().slice(-6)}
        </p>

        {/* Player Row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "0 60px",
            marginBottom: "24px",
          }}
        >
          {/* Creator */}
          <div style={{ textAlign: "center", width: "30%" }}>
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
                  width: "95px",
                  height: "95px",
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
          <div style={{ width: "40%" }}>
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
          <div style={{ textAlign: "center", width: "30%" }}>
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
                      width: "95px",
                      height: "95px",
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

        {/* Thin Divider */}
        <div
          style={{
            height: "1px",
            background: "rgba(255,255,255,0.08)",
            margin: "18px 0 25px 0",
          }}
        />

        {/* Amount Row */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-around",
            alignItems: "center",
            padding: "0 40px",
            marginBottom: "20px",
          }}
        >
          {/* Creator Side */}
          <div style={{ textAlign: "center" }}>
            <div
              style={{
                color: "#4ea1ff",
                fontWeight: "700",
                fontSize: "19px",
                marginBottom: "4px",
              }}
            >
              <img
                src={orIcon}
                alt="OR$"
                style={{
                  width: "22px",
                  marginRight: "6px",
                  verticalAlign: "middle",
                }}
              />
              {fmt(creatorAmt)} R$
            </div>
            <div style={{ color: "#57b3ff", fontSize: "14px" }}>
              {creatorPercent}%
            </div>
          </div>

          {/* Opponent Side */}
          <div style={{ textAlign: "center" }}>
            <div
              style={{
                color: "#4ea1ff",
                fontWeight: "700",
                fontSize: "19px",
                marginBottom: "4px",
              }}
            >
              <img
                src={orIcon}
                alt="OR$"
                style={{
                  width: "22px",
                  marginRight: "6px",
                  verticalAlign: "middle",
                }}
              />
              {fmt(opponentAmt)} R$
            </div>
            <div style={{ color: "#57b3ff", fontSize: "14px" }}>
              {opponentPercent}%
            </div>
          </div>
        </div>

        {/* Divider */}
        <div
          style={{
            height: "1px",
            background: "rgba(255,255,255,0.08)",
            marginBottom: "24px",
          }}
        />

        {/* Blank Item Boxes */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-evenly",
            gap: "20px",
          }}
        >
          <div
            style={{
              background: "#141b2b",
              borderRadius: "10px",
              height: "85px",
              width: "40%",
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
              width: "40%",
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
