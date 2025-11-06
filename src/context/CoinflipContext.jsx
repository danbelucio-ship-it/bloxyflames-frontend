import { createContext, useContext, useState } from "react";

const CoinflipContext = createContext();
export const useCoinflip = () => useContext(CoinflipContext);

export const CoinflipProvider = ({ children }) => {
  const [coinflips, setCoinflips] = useState([]);
  const [activeMatch, setActiveMatch] = useState(null);
  const [viewingFlip, setViewingFlip] = useState(null);

  // 🟠 Create new flip
  const createFlip = (user, amount, choice) => {
    const newFlip = {
      id: Date.now(),
      creator: { name: user.name, avatar: user.avatar, amount, choice },
      opponent: null,
      totalValue: amount,
      outcome: null,
      timestamp: new Date().toISOString(),
    };
    setCoinflips((prev) => [newFlip, ...prev]);
    return newFlip;
  };

  // 🔵 Join flip
  const joinFlip = (flipId, user, amount) => {
    let updatedFlip = null;
    setCoinflips((prev) =>
      prev.map((flip) => {
        if (flip.id === flipId && !flip.opponent) {
          updatedFlip = {
            ...flip,
            opponent: {
              name: user.name,
              avatar: user.avatar,
              amount,
              choice: flip.creator.choice === "H" ? "T" : "H",
            },
            totalValue: flip.creator.amount + amount,
          };
          return updatedFlip;
        }
        return flip;
      })
    );
    if (updatedFlip) setActiveMatch(updatedFlip);
  };

  // 🟢 View flip
  const viewFlip = (flip) => setViewingFlip(flip);

  // 🔴 Close all
  const closeAll = () => {
    setActiveMatch(null);
    setViewingFlip(null);
  };

  return (
    <CoinflipContext.Provider
      value={{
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
