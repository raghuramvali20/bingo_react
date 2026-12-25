import React, { useState, useEffect, createContext } from "react";
import { generatePlayerId } from "../services/playerService";

export const PlayerContext = createContext();

const defaultPlayerState = {
  name: "",
  totalMatchesCount: 0,
  matchesWon: 0,
  matchesLost: 0,
  playerId: generatePlayerId(),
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
