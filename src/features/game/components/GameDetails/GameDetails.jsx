import React from "react";
import "./gameDetails.css";

const GameDetails = ({
  playerName,
  opponentName,
  playerClassName,
  opponentClassName,
}) => (
  <div id="gameDetails">
    <div className={playerClassName} id="player">
      <span>{playerName}</span>
      <img src={null} alt="" />
    </div>
    <div className={opponentClassName} id="oppPlayer">
      <span>{opponentName}</span>
      <img src={null} alt="" />
    </div>
  </div>
);

export default GameDetails;
