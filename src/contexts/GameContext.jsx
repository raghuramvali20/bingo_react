import React, { createContext, useEffect, useState } from "react";

export const GameContext = createContext();

const defaultState = {
  noOfLinesForPlayer1: 0,
  noOfLinesForPlayer2 :0,
  nameOfThePlayer: "",
  nameOfTheOpponent: "",
  roomId: "",
  matchCurrentState: "pending",
  cells: null
};

export const GameProvider = ({ children }) => {
  // Initialize state from localStorage if present
  const [gameState, setGameState] = useState(() => {
    const storedState = window.localStorage.getItem("gameState");
    return storedState ? JSON.parse(storedState) : defaultState;
  });

  useEffect(() => {
    window.localStorage.setItem("gameState", JSON.stringify(gameState));
  }, [gameState]);

  return (
    <GameContext.Provider value={{ gameState, setGameState }}>
      {children}
    </GameContext.Provider>
  );
};