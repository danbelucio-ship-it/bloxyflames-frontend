import React, { useEffect, useState } from "react";
import hCoin from "../assets/icons/hcoin.png";
import tCoin from "../assets/icons/tcoin.png";
import orIcon from "../assets/icons/ors.png";
import robloxIcon from "../assets/icons/roblox.png";
import { useCoinflip } from "../context/CoinflipContext";
import { mockUser } from "../data/mockData";


export default function CreateCoinflipModal({ onClose }) {
  const [selectedCoin, setSelectedCoin] = useState("H");
  const { createFlip } = useCoinflip();

  const handleCreateFlip = () => {
    const amount = 0; // placeholder until deposit logic
    createFlip(mockUser, amount, selectedCoin);
    onClose();
  };


  // Lock background scroll
  useEffect(() => {
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = original;
    };
  }, []);

  // Close with ESC
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div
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
      onClick={onClose}
    >
      <div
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
        onClick={(e) => e.stopPropagation()}
      >
        {/* 🔹 Close Button */}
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
            transition: "0.15s",
          }}
          onMouseEnter={(e) =>
            (e.currentTarget.style.background = "#c0403a")
          }
          onMouseLeave={(e) =>
            (e.currentTarget.style.background = "#e1524a")
          }
        >
          ✕
        </button>

        {/* 🔹 Top Row — Search + Dropdowns */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "20px",
            gap: "10px",
          }}
        >
          {/* Search */}
          <div
            style={{
              width: "30%",
              position: "relative",
            }}
          >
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

          {/* Dropdowns */}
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
                cursor: "pointer",
                outline: "none",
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
                cursor: "pointer",
                outline: "none",
              }}
            >
              <option>Pet Simulator 99</option>
            </select>
          </div>
        </div>

        {/* 🔹 Middle Content — Inventory Box */}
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
            color: "#fff",
          }}
        >
          {/* Top-left currency section */}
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
            {/* OR$ icon */}
            <img
              src={orIcon}
              alt="OR$"
              style={{ width: "30px", height: "30px" }}
            />
            <span style={{ fontWeight: "600", color: "#fff" }}>0R$</span>

            {/* Roblox icon */}
            <img
              src={robloxIcon}
              alt="Roblox"
              style={{ width: "28px", height: "28px" }}
            />
            <span style={{ fontWeight: "600", color: "#fff" }}>0</span>

            {/* Add (+) button */}
            <button
              style={{
                background: "#ff7a00", // 🔸 same orange as Create
                color: "#fff",
                fontWeight: "700",
                border: "none",
                borderRadius: "6px",
                padding: "6px 13px",
                cursor: "pointer",
                fontSize: "18px",
                lineHeight: "1",
                transition: "0.2s",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.background = "#ff5500")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.background = "#ff7a00")
              }
            >
              +
            </button>
          </div>

          {/* Center: No items + Deposit */}
          <div style={{ textAlign: "center" }}>
            <h3
              style={{
                fontSize: "20px",
                fontWeight: "700",
                marginBottom: "6px",
              }}
            >
              No items!
            </h3>
            <p
              style={{
                color: "rgba(255,255,255,0.6)",
                marginBottom: "12px",
                fontSize: "14px",
              }}
            >
              No items were found...
            </p>
            <button
              style={{
                background: "#ff7a00", // 🔸 matches Create + +
                border: "none",
                borderRadius: "8px",
                color: "#fff",
                fontWeight: "600",
                padding: "8px 18px",
                cursor: "pointer",
                transition: "0.2s",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.background = "#ff5500")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.background = "#ff7a00")
              }
            >
              Deposit
            </button>
          </div>
        </div>

        {/* 🔹 Bottom Row — Coinflip Mode + Buttons */}
        <div
          style={{
            marginTop: "20px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          {/* Left: Coins + Mode */}
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <img
              src={hCoin}
              alt="H Coin"
              style={{
                width: "48px",
                height: "48px",
                opacity: selectedCoin === "H" ? 1 : 0.35,
                cursor: "pointer",
                transition: "0.2s",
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
                transition: "0.2s",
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
                cursor: "pointer",
                outline: "none",
              }}
            >
              <option>Normal Coinflip</option>
              <option>Crazy Coinflip</option>
            </select>
          </div>

          {/* Right: Buttons */}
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
                fontSize: "14px",
                transition: "0.2s",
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
                fontSize: "14px",
                transition: "0.2s",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.background = "#ff5500")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.background = "#ff7a00")
              }
            >
              Create R$0
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
