import React, {useState, useEffect, createContext} from "react";

export const PlayerContext = createContext();

const generatePlayerId = () => {
  const ts = Date.now().toString(36); // timestamp in base36
  const rand = Math.random().toString(36).substr(2, 4); // 4 random chars
  return (ts + rand).substr(-8); // last 8 chars for brevity
};

const defaultPlayerState = {
  name: "",
  totalMatchesCount: 0,
    matchesWon: 0,
    matchesLost: 0,
    playerId: generatePlayerId()
};
export const PlayerProvider = ({ children }) => {
  const [playerDetails, setPlayerDetails] = useState(() => {
    const storedDetails = window.localStorage.getItem("player-details");
    return storedDetails ? JSON.parse(storedDetails) : defaultPlayerState;
  });

  useEffect(() => {
    window.localStorage.setItem("player-details", JSON.stringify(playerDetails));
  }, [playerDetails]);

  return (
    <PlayerContext.Provider value={{ playerDetails, setPlayerDetails }}>
      {children}
    </PlayerContext.Provider>
  );
};