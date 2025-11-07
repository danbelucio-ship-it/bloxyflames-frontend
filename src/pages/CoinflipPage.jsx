      import React, { useState, useEffect } from "react";
      import CreateCoinflipModal from "../components/CreateCoinflipModal";
      import HistoryModal from "../components/HistoryModal";
      import CoinflipPreview from "../components/CoinflipPreview";
      import CoinflipMatchModal from "../components/CoinflipMatchModal";
      import CoinflipViewModal from "../components/CoinflipViewModal";
      import { useCoinflip } from "../context/CoinflipContext";
      import WalletModal from "../components/WalletModal";

      export default function CoinflipPage() {
        const [showModal, setShowModal] = useState(false);
        const [showHistory, setShowHistory] = useState(false);
        const [hasItems, setHasItems] = useState(false);
        const [showWallet, setShowWallet] = useState(false);

        const {
          coinflips,
          activeMatch,
          setActiveMatch,
          viewingFlip,
          setViewingFlip,
        } = useCoinflip();

        useEffect(() => {
          document.body.style.overflow =
            showModal || showHistory || showWallet ? "hidden" : "auto";
        }, [showModal, showHistory, showWallet]);

        return (
          <div
            style={{
              backgroundColor: "#0b0f1d",
              color: "white",
              minHeight: "100vh",
              padding: "40px",
              fontFamily: "Poppins, sans-serif",
            }}
          >
            {/* 🔹 Stats */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: "30px",
                gap: "20px",
              }}
            >
              {[
                { label: "Rooms", value: coinflips.length },
                { label: "Value", value: 0 },
                { label: "Items", value: 0 },
              ].map((stat, i) => (
                <div
                  key={i}
                  style={{
                    flex: 1,
                    backgroundColor: "#141726",
                    borderRadius: "12px",
                    padding: "20px 30px",
                    border: "1px solid rgba(255,255,255,0.05)",
                    boxShadow: "0 0 15px rgba(255,100,0,0.05)",
                  }}
                >
                  <div style={{ fontSize: "22px", fontWeight: "700" }}>
                    {stat.value}
                  </div>
                  <div
                    style={{
                      fontSize: "14px",
                      color: "rgba(255,255,255,0.6)",
                      fontWeight: "600",
                      marginTop: "4px",
                    }}
                  >
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            {/* 🔹 Controls */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "25px",
              }}
            >
              <div style={{ display: "flex", gap: "12px" }}>
                <button
                  onClick={() => setShowModal(true)}
                  style={{
                    background: "linear-gradient(90deg, #ff6600 0%, #ff944d 100%)",
                    color: "#fff",
                    border: "none",
                    padding: "10px 24px",
                    borderRadius: "10px",
                    fontWeight: "600",
                    fontSize: "15px",
                    cursor: "pointer",
                    boxShadow: "0 0 15px rgba(255,100,0,0.2)",
                    transition: "all 0.2s ease",
                  }}
                >
                  Create
                </button>

                <button
                  onClick={() => setShowHistory(true)}
                  style={{
                    backgroundColor: "#1c1f2a",
                    color: "#fff",
                    border: "1px solid rgba(255,255,255,0.08)",
                    padding: "10px 24px",
                    borderRadius: "10px",
                    fontWeight: "600",
                    fontSize: "15px",
                    cursor: "pointer",
                  }}
                >
                  History
                </button>

              </div>
            </div>

            {/* 🔹 List */}
            <CoinflipPreview />

            {/* 🔹 Modals */}
            {showModal && (
              <CreateCoinflipModal
                onClose={() => setShowModal(false)}
                hasItems={hasItems}
              />
            )}

            {showHistory && <HistoryModal onClose={() => setShowHistory(false)} />}

            {showWallet && (
              <WalletModal
                onClose={() => setShowWallet(false)}
                onDeposit={() => {
                  setShowWallet(false);
                  setShowModal(true); // or open your deposit modal instead
                }}
              />
            )}

            {activeMatch && (
              <CoinflipMatchModal
                flip={activeMatch}
                onClose={() => setActiveMatch(null)}
              />
            )}

            {viewingFlip && (
              <CoinflipViewModal
                flip={viewingFlip}
                onClose={() => setViewingFlip(null)}
              />
            )}
          </div>
        );
      }
