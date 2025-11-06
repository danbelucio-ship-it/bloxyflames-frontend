import React, { useState, useEffect } from "react";
import LoadingScreen from "./components/LoadingScreen";
import Home from "./pages/Home";
import CoinflipPage from "./pages/CoinflipPage";
import homeIcon from "./assets/icons/home.png";
import coinIcon from "./assets/icons/coin.png";
import tCoin from "./assets/icons/tcoin.png";
import trophyIcon from "./assets/icons/trophy.png";
import { CoinflipProvider } from "./context/CoinflipContext";

export default function App() {
  const [loading, setLoading] = useState(true);
  const [activePage, setActivePage] = useState("Home");

  // ⏳ Show loading screen for 4.6 seconds, then fade to app
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 4600);
    return () => clearTimeout(timer);
  }, []);

  // 🔥 If still loading, show the LoadingScreen
  if (loading) {
    return <LoadingScreen onFinish={() => setLoading(false)} />;
  }

  // 🌐 Once done loading, render the full app
  const navItems = [
    { name: "Home", icon: homeIcon },
    { name: "Coinflip", icon: coinIcon },
    { name: "Leaderboard", icon: trophyIcon },
  ];

  return (
    <CoinflipProvider>
      <div
        style={{
          minHeight: "100vh",
          backgroundColor: "#0b0f1d",
          color: "white",
          fontFamily: "Poppins, sans-serif",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* 🔥 Navbar */}
        <nav
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "0 40px",
            height: "85px",
            borderBottom: "1px solid rgba(255,255,255,0.1)",
            backgroundColor: "rgba(12,16,30,0.95)",
            position: "sticky",
            top: 0,
            zIndex: 100,
          }}
        >
          {/* LEFT: Logo */}
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <img
              src="/logo.png"
              alt="BloxyFlames Logo"
              style={{
                height: "105px",
                width: "auto",
                cursor: "pointer",
                transform: "scale(1.3)",
                filter: "drop-shadow(0 0 16px rgba(255,120,0,0.8))",
                transition: "transform 0.2s ease, filter 0.2s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "scale(1.35)";
                e.currentTarget.style.filter =
                  "drop-shadow(0 0 22px rgba(255,150,0,1))";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "scale(1.3)";
                e.currentTarget.style.filter =
                  "drop-shadow(0 0 16px rgba(255,120,0,0.8))";
              }}
              onClick={() => setActivePage("Home")}
            />
          </div>

          {/* CENTER: Wallet */}
          <div className="wallet-container">
            <div
              style={{
                display: "flex",
                alignItems: "center",
                backgroundColor: "#11131d",
                borderRadius: "12px",
                overflow: "hidden",
                boxShadow: "0 0 20px rgba(255, 100, 0, 0.15)",
                border: "1px solid rgba(255, 255, 255, 0.05)",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  padding: "8px 16px",
                  backgroundColor: "#0d0f18",
                }}
              >
                <img
                  src={tCoin}
                  alt="Wallet Coin"
                  style={{
                    width: "26px",
                    height: "26px",
                    filter: "drop-shadow(0 0 4px rgba(255,120,0,0.6))",
                  }}
                />
                <span
                  style={{ color: "#fff", fontWeight: "600", fontSize: "15px" }}
                >
                  0.00
                </span>
              </div>
              <button
                style={{
                  background: "linear-gradient(90deg, #ff6600 0%, #ff944d 100%)",
                  border: "none",
                  color: "#fff",
                  padding: "10px 20px",
                  fontWeight: "700",
                  fontSize: "15px",
                  cursor: "pointer",
                  borderRadius: "0 10px 10px 0",
                  boxShadow: "0 0 15px rgba(255,120,0,0.3)",
                }}
              >
                Wallet
              </button>
            </div>
          </div>

          {/* RIGHT: Menu + Avatar */}
          <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
            {/* Desktop Links */}
            <div className="nav-links" style={{ display: "flex", gap: "30px" }}>
              {navItems.map((item) => (
                <div
                  key={item.name}
                  onClick={() => setActivePage(item.name)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    cursor: "pointer",
                    color: activePage === item.name ? "#ff6b00" : "#fff",
                    fontWeight: "500",
                    transition: "color 0.25s ease",
                  }}
                >
                  <img
                    src={item.icon}
                    alt={item.label}
                    style={{
                      width: "22px",
                      height: "22px",
                      filter:
                        activePage === item.name
                          ? "invert(66%) sepia(90%) saturate(800%) hue-rotate(360deg) brightness(1.2)"
                          : "invert(1)",
                    }}
                  />
                  <span>{item.name}</span>
                </div>
              ))}
            </div>

            {/* Avatar */}
            <div
              style={{
                height: "45px",
                width: "45px",
                borderRadius: "50%",
                backgroundColor: "#1c1f2a",
                border: "2px solid rgba(255,100,0,0.7)",
                backgroundImage: "url('/avatar.png')",
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            ></div>

            {/* Hamburger (Mobile) */}
            <div
              className="hamburger"
              onClick={() => {
                document
                  .querySelector(".mobile-menu")
                  .classList.toggle("active");
              }}
            >
              <div></div>
              <div></div>
              <div></div>
            </div>
          </div>

          {/* Mobile Menu Dropdown */}
          <div className="mobile-menu">
            {navItems.map((item) => (
              <div
                key={item.name}
                onClick={() => {
                  setActivePage(item.name);
                  document
                    .querySelector(".mobile-menu")
                    .classList.remove("active");
                }}
              >
                {item.name}
              </div>
            ))}
          </div>
        </nav>

        {/* 🧨 Main Content Area */}
        <main style={{ flex: 1 }}>
          {activePage === "Home" && <Home />}
          {activePage === "Coinflip" && <CoinflipPage />}
        </main>

        {/* ⚫ Footer */}
        <footer
          style={{
            textAlign: "center",
            padding: "20px",
            borderTop: "1px solid rgba(255,255,255,0.1)",
            fontSize: "14px",
            color: "#777",
          }}
        >
          © {new Date().getFullYear()} BloxyFlames. All Rights Reserved.
        </footer>
      </div>
    </CoinflipProvider>
  );
}
