import React, { useState } from "react";
import { useCoinflip } from "../context/CoinflipContext";
import hCoin from "../assets/icons/hcoin.png"; // ✅ needed
import tCoin from "../assets/icons/tcoin.png"; // ✅ needed
import JoinCoinflipModal from "./JoinCoinflipModal"; // ✅ needed

export default function CoinflipPreview() {
  const { coinflips, setViewingFlip } = useCoinflip(); // ✅ added view modal trigger
  const [selectedFlip, setSelectedFlip] = useState(null);

  if (coinflips.length === 0) {
    return (
      <div
        style={{
          textAlign: "center",
          color: "rgba(255,255,255,0.5)",
          marginTop: "40px",
        }}
      >
        No active flips yet. Create one to get started 🔥
      </div>
    );
  }

  return (
    <>
      <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
        {coinflips.map((flip) => {
          const creatorCoin = flip.creator.choice === "H" ? hCoin : tCoin;
          const opponentCoin = flip.creator.choice === "H" ? tCoin : hCoin;

          return (
            <div
              key={flip.id}
              style={{
                background: "#141726",
                border: "1px solid rgba(255,255,255,0.05)",
                borderRadius: "10px",
                padding: "14px 22px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                transition: "0.2s ease",
              }}
            >
              {/* LEFT: Creator vs Opponent */}
              <div style={{ display: "flex", alignItems: "center", gap: "55px" }}>
                {/* Creator */}
                <div style={{ position: "relative" }}>
                  <div
                    style={{
                      width: "70px",
                      height: "70px",
                      borderRadius: "50%",
                      overflow: "hidden",
                      border: "1px solid rgba(255,255,255,0.1)",
                      background: "#1a1f2f",
                    }}
                  >
                    <img
                      src={flip.creator.avatar}
                      alt="creator"
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                      }}
                    />
                  </div>
                  <img
                    src={creatorCoin}
                    alt="coin"
                    style={{
                      position: "absolute",
                      top: "-8px",
                      right: "-8px",
                      width: "30px",
                    }}
                  />
                </div>

                {/* VS */}
                <span
                  style={{
                    fontWeight: "700",
                    color: "rgba(255,255,255,0.75)",
                    fontSize: "16px",
                  }}
                >
                  VS
                </span>

                {/* Opponent */}
                <div style={{ position: "relative" }}>
                  {flip.opponent ? (
                    <>
                      <div
                        style={{
                          width: "70px",
                          height: "70px",
                          borderRadius: "50%",
                          overflow: "hidden",
                          border: "1px solid rgba(255,255,255,0.1)",
                          background: "#1a1f2f",
                        }}
                      >
                        <img
                          src={flip.opponent.avatar}
                          alt="opponent"
                          style={{
                            width: "100%",
                            height: "100%",
                            objectFit: "cover",
                          }}
                        />
                      </div>
                      <img
                        src={flip.opponent.choice === "H" ? hCoin : tCoin}
                        alt="coin"
                        style={{
                          position: "absolute",
                          top: "-8px",
                          right: "-8px",
                          width: "30px",
                        }}
                      />
                    </>
                  ) : (
                    <>
                      <div
                        style={{
                          width: "70px",
                          height: "70px",
                          borderRadius: "50%",
                          overflow: "hidden",
                          border: "1px solid rgba(255,255,255,0.05)",
                          background: "#1a1f2f",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "rgba(255,255,255,0.3)",
                          fontWeight: "600",
                          fontSize: "20px",
                        }}
                      >
                        ?
                      </div>
                      <img
                        src={opponentCoin}
                        alt="coin"
                        style={{
                          position: "absolute",
                          top: "-8px",
                          right: "-8px",
                          width: "30px",
                          opacity: "0.4",
                        }}
                      />
                    </>
                  )}
                </div>
              </div>

              {/* RIGHT: Value & Buttons */}
              <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                {/* Value */}
                <div style={{ textAlign: "right" }}>
                  <div
                    style={{
                      fontWeight: "700",
                      color: "#4ea1ff",
                      fontSize: "16px",
                    }}
                  >
                    {flip.totalValue} R$
                  </div>
                  <div
                    style={{
                      fontSize: "13px",
                      color: "rgba(255,255,255,0.6)",
                    }}
                  >
                    {Math.round(flip.totalValue * 0.9)} R$ –{" "}
                    {Math.round(flip.totalValue * 1.1)} R$
                  </div>
                </div>

                {/* Buttons */}
                <div style={{ display: "flex", gap: "8px" }}>
                  {!flip.opponent && (
                    <button
                      onClick={() => setSelectedFlip(flip)} // 🔹 open Join modal
                      style={{
                        background: "#007bff",
                        color: "#fff",
                        border: "none",
                        borderRadius: "6px",
                        padding: "8px 18px",
                        fontWeight: "600",
                        cursor: "pointer",
                        fontSize: "14px",
                      }}
                    >
                      Join
                    </button>
                  )}
                  <button
                    onClick={() => setViewingFlip(flip)} // 👈 open View modal globally
                    style={{
                      background: "#22283a",
                      color: "#ccc",
                      border: "none",
                      borderRadius: "6px",
                      padding: "8px 18px",
                      fontWeight: "500",
                      cursor: "pointer",
                      fontSize: "14px",
                    }}
                  >
                    View
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* 🔹 Join Modal */}
      {selectedFlip && (
        <JoinCoinflipModal
          flip={selectedFlip}
          onClose={() => setSelectedFlip(null)}
        />
      )}
    </>
  );
}
