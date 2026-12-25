import { useContext, useState } from "react";
import { GameContext } from "../../../shared/contexts/GameContext";

const useGamePageController = () => {
  const { gameState } = useContext(GameContext);
  const [playerName] = useState(gameState.nameOfThePlayer);
  const [opponentName] = useState(gameState.nameOfTheOpponent);
  const currentTurn = gameState.currentTurn;
  return {
    playerName,
    opponentName,
    playerClassName: currentTurn ? "player currentTurn" : "player",
    opponentClassName: currentTurn ? "player" : "player currentTurn",
  };
};

export default useGamePageController;
