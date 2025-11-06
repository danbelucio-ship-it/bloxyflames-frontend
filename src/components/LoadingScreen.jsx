import React, { useEffect, useState } from "react";

export default function LoadingScreen({ onFinish }) {
  const [fadeOut, setFadeOut] = useState(false);
  const [fadeIn, setFadeIn] = useState(false);

  // 🎧 Play .wav sound effects
  useEffect(() => {
    const whoosh = new Audio("/flame_in.wav");
    const crackle = new Audio("/flame_out.wav");

    whoosh.volume = 0.4;
    crackle.volume = 0.35;

    whoosh.play().catch(() => {});
    setTimeout(() => setFadeIn(true), 100);

    // 🔥 Crackle starts earlier now
    const fadeTimer = setTimeout(() => {
      crackle.play().catch(() => {});
      setTimeout(() => setFadeOut(true), 400);
    }, 3000);

    const endTimer = setTimeout(() => onFinish && onFinish(), 4600);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(endTimer);
    };
  }, [onFinish]);


  return (
    <div
      style={{
        height: "100vh",
        width: "100vw",
        background: "#090d1b",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "Poppins, sans-serif",
        overflow: "hidden",
        opacity: fadeOut ? 0 : fadeIn ? 1 : 0,
        transition: "opacity 1.2s ease-in-out",
        position: "relative",
        animation: "backgroundPulse 3s ease-in-out infinite",
      }}
    >
      {/* 🔥 Heat shimmer distortion behind logo */}
      <div
        style={{
          position: "absolute",
          width: "300px",
          height: "200px",
          top: "40%",
          background:
            "radial-gradient(circle, rgba(255,140,0,0.1) 0%, transparent 70%)",
          filter: "blur(20px)",
          animation: "shimmer 3s ease-in-out infinite",
          zIndex: 1,
        }}
      />

      {/* ✨ Floating glowing logo */}
      <img
        src="/logo.png"
        alt="BloxyFlames Logo"
        style={{
          width: "270px",
          height: "auto",
          marginBottom: "40px",
          animation:
            "float 2.5s ease-in-out infinite, glow 2.5s ease-in-out infinite",
          filter: "drop-shadow(0 0 20px rgba(255, 120, 0, 0.9))",
          zIndex: 3,
        }}
      />

      {/* 🔄 Orange rotating loader */}
      <div
        style={{
          width: "70px",
          height: "70px",
          borderRadius: "50%",
          border: "4px solid rgba(255,255,255,0.1)",
          borderTop: "4px solid #ff6600",
          animation: "spin 1s linear infinite",
          zIndex: 3,
        }}
      />

      {/* ✴️ Flickering Loading text */}
      <p
        style={{
          marginTop: "20px",
          color: "#bbb",
          fontSize: "16px",
          animation: "flicker 2.5s infinite",
          zIndex: 3,
        }}
      >
        Loading...
      </p>

      {/* 🌫️ Ambient smoke layer */}
      <div className="smoke">
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="smoke-cloud"
            style={{
              position: "absolute",
              bottom: 0,
              left: `${Math.random() * 100}%`,
              width: `${150 + Math.random() * 150}px`,
              height: `${50 + Math.random() * 40}px`,
              background:
                "radial-gradient(circle, rgba(255, 120, 0, 0.12), transparent 70%)",
              filter: "blur(40px)",
              animation: `drift ${10 + Math.random() * 10}s linear ${
                Math.random() * 5
              }s infinite`,
              opacity: 0.3,
            }}
          />
        ))}
      </div>

      {/* 🔥 Rising sparks */}
      <div className="particles">
        {[...Array(25)].map((_, i) => (
          <span
            key={i}
            style={{
              position: "absolute",
              bottom: `${Math.random() * 20}%`,
              left: `${Math.random() * 100}%`,
              width: `${2 + Math.random() * 2}px`,
              height: `${6 + Math.random() * 4}px`,
              background:
                "linear-gradient(to top, rgba(255,120,0,0.8), transparent)",
              borderRadius: "50%",
              animation: `rise ${
                2 + Math.random() * 2
              }s linear ${Math.random() * 2}s infinite`,
              opacity: 0.7,
            }}
          />
        ))}
      </div>

      {/* ✨ Animations */}
      <style>
        {`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }

          @keyframes float {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-12px); }
          }

          @keyframes glow {
            0%, 100% {
              filter: drop-shadow(0 0 15px rgba(255, 120, 0, 0.8));
            }
            50% {
              filter: drop-shadow(0 0 25px rgba(255, 150, 0, 1));
            }
          }

          @keyframes backgroundPulse {
            0%, 100% {
              background-color: #090d1b;
            }
            50% {
              background-color: #141a24;
              box-shadow: 0 0 50px rgba(255, 100, 0, 0.25) inset;
            }
          }

          @keyframes rise {
            0% { transform: translateY(0) scale(1); opacity: 1; }
            80% { opacity: 0.5; }
            100% { transform: translateY(-140px) scale(0.8); opacity: 0; }
          }

          @keyframes shimmer {
            0%, 100% { transform: scaleY(1); opacity: 0.5; }
            50% { transform: scaleY(1.2); opacity: 1; }
          }

          @keyframes drift {
            0% { transform: translateX(0); opacity: 0.3; }
            50% { opacity: 0.5; }
            100% { transform: translateX(-100px); opacity: 0.2; }
          }

          @keyframes flicker {
            0%, 100% { opacity: 1; }
            45% { opacity: 0.8; }
            50% { opacity: 0.4; }
            55% { opacity: 1; }
            70% { opacity: 0.7; }
            90% { opacity: 1; }
          }
        `}
      </style>
    </div>
  );
}
