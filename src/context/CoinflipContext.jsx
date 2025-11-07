import React, { createContext, useContext, useState } from "react";

// Create context
const CoinflipContext = createContext();
export const useCoinflip = () => useContext(CoinflipContext);

// Helper: safely sum item values
const sumItems = (items = []) =>
  items.reduce((acc, it) => acc + (Number(it.value) || 0), 0);

export const CoinflipProvider = ({ children }) => {
  // 🧍 User system
  const [user, setUser] = useState({
    isVerified: false,
    name: null,
    avatar: null,
  });

  // 🎮 Flip system
  const [coinflips, setCoinflips] = useState([]);
  const [activeMatch, setActiveMatch] = useState(null);
  const [viewingFlip, setViewingFlip] = useState(null);

  // Create new flip with items
  const createFlip = (user, _amountIgnored, choice, creatorItems = []) => {
    const amount = sumItems(creatorItems);
    const newFlip = {
      id: Date.now(),
      creator: {
        name: user.name,
        avatar: user.avatar,
        choice, // "H" | "T"
        items: creatorItems,
        amount,
      },
      opponent: null,
      totalValue: amount,
      outcome: null,
      timestamp: new Date().toISOString(),
    };
    setCoinflips((prev) => [newFlip, ...prev]);
    return newFlip;
  };

  // Join flip with items
  const joinFlip = (flipId, user, opponentItems = []) => {
    setCoinflips((prev) => {
      let updated = null;
      const next = prev.map((flip) => {
        if (flip.id !== flipId || flip.opponent) return flip;

        const oppAmount = sumItems(opponentItems);
        updated = {
          ...flip,
          opponent: {
            name: user.name,
            avatar: user.avatar,
            choice: flip.creator.choice === "H" ? "T" : "H",
            items: opponentItems,
            amount: oppAmount,
          },
          totalValue: (flip.creator.amount || 0) + oppAmount,
        };
        return updated;
      });
      if (updated) setActiveMatch(updated);
      return next;
    });
  };

  // Helpers for viewing
  const viewFlip = (flip) => setViewingFlip(flip);
  const closeAll = () => {
    setActiveMatch(null);
    setViewingFlip(null);
  };

  return (
    <CoinflipContext.Provider
      value={{
        user,
        setUser,
        coinflips,
        createFlip,
        joinFlip,
        activeMatch,
        setActiveMatch,
        viewingFlip,
        setViewingFlip,
        viewFlip,
        closeAll,
      }}
    >
      {children}
    </CoinflipContext.Provider>
  );
};
