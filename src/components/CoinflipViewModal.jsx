            import React, { useEffect } from "react";
            import hCoin from "../assets/icons/hcoin.png";
            import tCoin from "../assets/icons/tcoin.png";
            import orIcon from "../assets/icons/ors.png";

            export default function CoinflipViewModal({ flip, onClose }) {
              useEffect(() => {
                document.body.style.overflow = "hidden";
                return () => (document.body.style.overflow = "auto");
              }, []);

              const creatorCoin = flip.creator.choice === "H" ? hCoin : tCoin;
              const opponentCoin = flip.creator.choice === "H" ? tCoin : hCoin;
              const hasOpponent = !!flip.opponent;

              const total =
                flip.creator.amount + (flip.opponent?.amount ? flip.opponent.amount : 0);
              const creatorPercent = total
                ? ((flip.creator.amount / total) * 100).toFixed(2)
                : "100.00";
              const opponentPercent = total
                ? ((flip.opponent?.amount / total) * 100).toFixed(2)
                : "0.00";

              return (
                <div
                  onClick={onClose}
                  style={{
                    position: "fixed",
                    inset: 0,
                    background: "rgba(0,0,0,0.7)",
                    backdropFilter: "blur(5px)",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    zIndex: 3000,
                    transition: "opacity 0.25s ease",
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
                      padding: "40px 24px",
                      textAlign: "center",
                      position: "relative",
                      transform: "scale(1)",
                      transition: "transform 0.25s ease",
                    }}
                  >
                    <button
                      onClick={onClose}
                      style={{
                        position: "absolute",
                        top: "16px",
                        right: "16px",
                        width: "32px",
                        height: "32px",
                        borderRadius: "50%",
                        border: "none",
                        background: "#e1524a",
                        color: "#fff",
                        fontSize: "18px",
                        cursor: "pointer",
                      }}
                    >
                      ✕
                    </button>

                    <h2 style={{ marginBottom: "10px", fontWeight: "700" }}>
                      {hasOpponent ? "Coinflip Match" : "Waiting for Opponent"}
                    </h2>
                    <p style={{ color: "#777", fontSize: "13px", marginBottom: "25px" }}>
                      #{flip.id.toString().slice(-6)}
                    </p>

                    {/* Avatars */}
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-around",
                        marginBottom: "30px",
                      }}
                    >
                      <div style={{ textAlign: "center" }}>
                        <div style={{ position: "relative", display: "inline-block" }}>
                          <img
                            src={flip.creator.avatar}
                            alt="creator"
                            style={{
                              width: "90px",
                              height: "90px",
                              borderRadius: "50%",
                              border: "2px solid rgba(255,255,255,0.1)",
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

                      <img
                        src={flip.creator.choice === "H" ? hCoin : tCoin}
                        alt="center coin"
                        style={{ width: "85px", height: "85px", opacity: 1 }}
                      />

                      <div style={{ textAlign: "center" }}>
                        {hasOpponent ? (
                          <>
                            <div style={{ position: "relative", display: "inline-block" }}>
                              <img
                                src={flip.opponent.avatar}
                                alt="opponent"
                                style={{
                                  width: "90px",
                                  height: "90px",
                                  borderRadius: "50%",
                                  border: "2px solid rgba(255,255,255,0.1)",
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
                          <h4 style={{ color: "#777", marginTop: "45px" }}>Waiting...</h4>
                        )}
                      </div>
                    </div>

                    {/* Values */}
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        padding: "0 60px",
                        marginBottom: "25px",
                      }}
                    >
                      <div style={{ textAlign: "center" }}>
                        <div style={{ fontWeight: "700", color: "#4ea1ff", fontSize: "18px" }}>
                          <img src={orIcon} alt="R$" style={{ width: "20px", marginRight: "5px", verticalAlign: "middle" }} />
                          {flip.creator.amount.toLocaleString()} R$
                        </div>
                        <div style={{ color: "#57b3ff", fontSize: "14px" }}>
                          {creatorPercent}%
                        </div>
                      </div>
                      <div style={{ textAlign: "center" }}>
                        <div style={{ fontWeight: "700", color: "#4ea1ff", fontSize: "18px" }}>
                          <img src={orIcon} alt="R$" style={{ width: "20px", marginRight: "5px", verticalAlign: "middle" }} />
                          {flip.opponent ? flip.opponent.amount.toLocaleString() : 0} R$
                        </div>
                        <div style={{ color: "#57b3ff", fontSize: "14px" }}>
                          {opponentPercent}%
                        </div>
                      </div>
                    </div>

                    {/* Item cards */}
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-evenly",
                        gap: "20px",
                        flexWrap: "wrap",
                      }}
                    >
                      <div
                        style={{
                          background: "#141b2b",
                          borderRadius: "10px",
                          padding: "10px 18px",
                          color: "#ccc",
                          minWidth: "200px",
                        }}
                      >
                        <p style={{ fontWeight: "600" }}>Golden Huge Lightning Bat</p>
                        <p style={{ color: "#4ea1ff", fontSize: "14px" }}>R$130,000</p>
                      </div>
                      {hasOpponent && (
                        <div
                          style={{
                            background: "#141b2b",
                            borderRadius: "10px",
                            padding: "10px 18px",
                            color: "#ccc",
                            minWidth: "200px",
                          }}
                        >
                          <p style={{ fontWeight: "600" }}>Titanic Dolphin</p>
                          <p style={{ color: "#4ea1ff", fontSize: "14px" }}>R$7,700,000</p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            }
