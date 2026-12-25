import React from "react";
import GameBoard from "../components/GameBoard/GameBoard";
import GameDetails from "../components/GameDetails/GameDetails";
import useGameBoardController from "../controllers/useGameBoardController";
import useGamePageController from "../controllers/useGamePageController";
import "./gamePage.css";

const GamePage = () => {
  const board = useGameBoardController();
  const {
    playerName,
    opponentName,
    playerClassName,
    opponentClassName,
  } = useGamePageController();

  return (
    <div id="gamePage" className="page">
      <div className="max-width gamePageContainer">
        <GameDetails
          playerName={playerName}
          opponentName={opponentName}
          playerClassName={playerClassName}
          opponentClassName={opponentClassName}
        />
        <GameBoard {...board} />
      </div>
    </div>
  );
};

export default GamePage;
