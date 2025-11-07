import React, { useEffect, useState } from "react";
import hCoin from "../assets/icons/hcoin.png";
import tCoin from "../assets/icons/tcoin.png";
import orIcon from "../assets/icons/ors.png";
import robloxIcon from "../assets/icons/roblox.png";
import { useCoinflip } from "../context/CoinflipContext";
import { mockUser } from "../data/mockData";

export default function CreateCoinflipModal({ onClose }) {
  const [selectedCoin, setSelectedCoin] = useState("H");
  const [showDepositPopup, setShowDepositPopup] = useState(false);
  const { createFlip } = useCoinflip();

  // ⚠️ Temporary empty inventory (no items yet)
  const creatorItems = []; // No items = value = 0

  const handleCreateFlip = () => {
    const totalValue = creatorItems.reduce((sum, i) => sum + i.value, 0);

    if (totalValue <= 0) {
      // ⛔ Prevent creating a flip with 0 value
      setShowDepositPopup(true);
      return;
    }

    // Only runs if player actually has value
    createFlip(mockUser, totalValue, selectedCoin, creatorItems);
    onClose();
  };

  // Lock scroll
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => (document.body.style.overflow = prev);
  }, []);

  // Allow closing with ESC
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <>
      {/* ================== MAIN CREATE MODAL ================== */}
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
              boxShadow: "0 0 10px rgba(225,82,74,0.4)",
            }}
          >
            ✕
          </button>

          {/* 🔹 Search / Filters */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "20px",
              gap: "10px",
            }}
          >
            <div style={{ width: "30%", position: "relative" }}>
              <input
                type="text"
                placeholder="Search for an item..."
                style={{
                  width: "100%",
                  background: "#0f1525",
                  border: "1px solid rgba(255,255,255,0.08)",
                  color: "#fff",
                  padding: "10px 14px 10px 38px",
                  borderRadius: "8px",
                  fontSize: "15px",
                  outline: "none",
                }}
              />
              <span
                style={{
                  position: "absolute",
                  left: "12px",
                  top: "50%",
                  transform: "translateY(-50%)",
                  fontSize: "16px",
                  color: "rgba(255,255,255,0.6)",
                }}
              >
                🔍
              </span>
            </div>

            <div style={{ display: "flex", gap: "10px" }}>
              <select
                style={{
                  background: "#141b2b",
                  color: "#fff",
                  border: "1px solid rgba(255,255,255,0.08)",
                  borderRadius: "8px",
                  padding: "9px 12px",
                  fontWeight: "600",
                  fontSize: "14px",
                }}
              >
                <option>Highest to Lowest</option>
                <option>Lowest to Highest</option>
              </select>

              <select
                style={{
                  background: "#141b2b",
                  color: "#fff",
                  border: "1px solid rgba(255,255,255,0.08)",
                  borderRadius: "8px",
                  padding: "9px 12px",
                  fontWeight: "600",
                  fontSize: "14px",
                }}
              >
                <option>Pet Simulator 99</option>
              </select>
            </div>
          </div>

          {/* 🔹 Inventory Area */}
          <div
            style={{
              background: "#151a29",
              borderRadius: "12px",
              border: "1px solid rgba(255,255,255,0.08)",
              height: "400px",
              position: "relative",
              padding: "20px",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <div
              style={{
                position: "absolute",
                top: "20px",
                left: "20px",
                display: "flex",
                alignItems: "center",
                gap: "10px",
              }}
            >
              <img src={orIcon} alt="OR$" style={{ width: "30px" }} />
              <span style={{ fontWeight: "600" }}>0R$</span>
              <img src={robloxIcon} alt="Roblox" style={{ width: "28px" }} />
              <span style={{ fontWeight: "600" }}>0</span>

              <button
                style={{
                  background: "#ff7a00",
                  color: "#fff",
                  fontWeight: "700",
                  border: "none",
                  borderRadius: "6px",
                  padding: "6px 13px",
                  cursor: "pointer",
                  fontSize: "18px",
                }}
              >
                +
              </button>
            </div>

            <div style={{ textAlign: "center" }}>
              <h3 style={{ fontSize: "20px", fontWeight: "700", marginBottom: "6px" }}>
                No items!
              </h3>
              <p style={{ color: "rgba(255,255,255,0.6)", marginBottom: "12px" }}>
                No items were found...
              </p>
              <button
                style={{
                  background: "#ff7a00",
                  border: "none",
                  borderRadius: "8px",
                  color: "#fff",
                  fontWeight: "600",
                  padding: "8px 18px",
                  cursor: "pointer",
                }}
              >
                Deposit
              </button>
            </div>
          </div>

          {/* 🔹 Bottom Section */}
          <div
            style={{
              marginTop: "20px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <img
                src={hCoin}
                alt="H Coin"
                style={{
                  width: "48px",
                  height: "48px",
                  opacity: selectedCoin === "H" ? 1 : 0.35,
                  cursor: "pointer",
                }}
                onClick={() => setSelectedCoin("H")}
              />
              <img
                src={tCoin}
                alt="T Coin"
                style={{
                  width: "48px",
                  height: "48px",
                  opacity: selectedCoin === "T" ? 1 : 0.35,
                  cursor: "pointer",
                }}
                onClick={() => setSelectedCoin("T")}
              />

              <select
                style={{
                  background: "#141b2b",
                  color: "#fff",
                  border: "1px solid rgba(255,255,255,0.08)",
                  borderRadius: "8px",
                  padding: "9px 14px",
                  fontWeight: "600",
                  fontSize: "14px",
                }}
              >
                <option>Normal Coinflip</option>
                <option>Crazy Coinflip</option>
              </select>
            </div>

            <div style={{ display: "flex", gap: "12px" }}>
              <button
                style={{
                  background: "#181c2c",
                  color: "#fff",
                  border: "none",
                  borderRadius: "8px",
                  padding: "10px 20px",
                  fontWeight: "600",
                  cursor: "pointer",
                }}
              >
                Nothing to Select
              </button>

              <button
                onClick={handleCreateFlip}
                style={{
                  background: "#ff7a00",
                  color: "#fff",
                  border: "none",
                  borderRadius: "8px",
                  padding: "10px 20px",
                  fontWeight: "700",
                  cursor: "pointer",
                }}
              >
                Create R$0
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ================== POPUP: Deposit Required ================== */}
      {showDepositPopup && (
        <div
          onClick={() => setShowDepositPopup(false)}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.75)",
            backdropFilter: "blur(5px)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 2000,
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: "#181a28",
              borderRadius: "12px",
              padding: "30px 40px",
              textAlign: "center",
              border: "1px solid rgba(255,255,255,0.1)",
              boxShadow: "0 0 25px rgba(0,0,0,0.6)",
            }}
          >
            <h2 style={{ marginBottom: "10px", color: "#fff" }}>Deposit Required</h2>
            <p style={{ color: "rgba(255,255,255,0.7)", fontSize: "14px" }}>
              You need to deposit items to create.
            </p>
            <button
              onClick={() => setShowDepositPopup(false)}
              style={{
                marginTop: "18px",
                background: "#ff7a00",
                border: "none",
                borderRadius: "8px",
                color: "#fff",
                fontWeight: "600",
                padding: "8px 20px",
                cursor: "pointer",
              }}
            >
              Okay
            </button>
          </div>
        </div>
      )}
    </>
  );
}
