import React, { useEffect } from "react";
import hCoin from "../assets/icons/hcoin.png";
import tCoin from "../assets/icons/tcoin.png";
import orIcon from "../assets/icons/ors.png";

export default function CoinflipMatchModal({ flip, onClose }) {
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => (document.body.style.overflow = "auto");
  }, []);

  const creatorCoin = flip.creator.choice === "H" ? hCoin : tCoin;
  const opponentCoin = flip.creator.choice === "H" ? tCoin : hCoin;

  const total = flip.creator.amount + (flip.opponent?.amount || 0);
  const creatorPercent = ((flip.creator.amount / total) * 100).toFixed(2);
  const opponentPercent = ((flip.opponent?.amount / total) * 100).toFixed(2);

  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.7)",
        backdropFilter: "blur(4px)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 2000,
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: "900px",
          background: "#0d111d",
          borderRadius: "14px",
          border: "1px solid rgba(255,255,255,0.05)",
          boxShadow: "0 10px 40px rgba(0,0,0,0.5)",
          color: "#fff",
          fontFamily: "Poppins, sans-serif",
          padding: "32px 24px",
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

        {/* Avatars and Coin */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            margin: "20px 0 40px",
          }}
        >
          {/* Creator */}
          <div style={{ width: "33%", textAlign: "center" }}>
            <div style={{ position: "relative", display: "inline-block" }}>
              <img
                src={flip.creator.avatar}
                alt="creator"
                style={{
                  width: "90px",
                  height: "90px",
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
                width: "90px",
                height: "90px",
                filter: "drop-shadow(0 0 10px rgba(255,255,255,0.3))",
              }}
            />
            <p
              style={{
                color: "#999",
                fontSize: "13px",
                marginTop: "8px",
              }}
            >
              #{flip.id.toString().slice(-6)}
            </p>
          </div>

          {/* Opponent */}
          <div style={{ width: "33%", textAlign: "center" }}>
            {flip.opponent ? (
              <>
                <div style={{ position: "relative", display: "inline-block" }}>
                  <img
                    src={flip.opponent.avatar}
                    alt="opponent"
                    style={{
                      width: "90px",
                      height: "90px",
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
              <h4 style={{ color: "#777" }}>Waiting for opponent...</h4>
            )}
          </div>
        </div>

        {/* Amounts */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "30px",
          }}
        >
          <div style={{ width: "40%", textAlign: "center" }}>
            <div style={{ color: "#4ea1ff", fontWeight: "700", fontSize: "18px" }}>
              <img src={orIcon} alt="OR$" style={{ width: "22px", marginRight: "6px", verticalAlign: "middle" }} />
              {flip.creator.amount.toLocaleString()} R$
            </div>
            <div style={{ color: "#57b3ff", fontSize: "14px" }}>
              {creatorPercent}% 
            </div>
          </div>

          <div style={{ width: "40%", textAlign: "center" }}>
            {flip.opponent && (
              <>
                <div style={{ color: "#4ea1ff", fontWeight: "700", fontSize: "18px" }}>
                  <img src={orIcon} alt="OR$" style={{ width: "22px", marginRight: "6px", verticalAlign: "middle" }} />
                  {flip.opponent.amount.toLocaleString()} R$
                </div>
                <div style={{ color: "#57b3ff", fontSize: "14px" }}>
                  {opponentPercent}%
                </div>
              </>
            )}
          </div>
        </div>

        {/* Items list placeholder */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-around",
            padding: "0 40px",
          }}
        >
          <div
            style={{
              background: "#141b2b",
              borderRadius: "10px",
              padding: "14px 20px",
              width: "40%",
              color: "#bbb",
            }}
          >
            <p>Titanic Gingerbread Dragon</p>
            <p style={{ color: "#4ea1ff", fontSize: "13px" }}>R$10.3M</p>
          </div>

          <div
            style={{
              background: "#141b2b",
              borderRadius: "10px",
              padding: "14px 20px",
              width: "40%",
              color: "#bbb",
            }}
          >
            <p>Titanic Dino Cat</p>
            <p style={{ color: "#4ea1ff", fontSize: "13px" }}>R$10.1M</p>
          </div>
        </div>
      </div>
    </div>
  );
}
