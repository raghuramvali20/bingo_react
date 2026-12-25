import React from "react";
import useOpponentFinderController from "../controllers/useOpponentFinderController";
import "./gameStarterPage.css";

const OpponentFinder = () => {
  const {
    timer,
    findingState,
    inputName,
    hasPlayerName,
    showNameForm,
    handleInput,
    startGame,
  } = useOpponentFinderController();

  return (
    <div className="page">
      <div className="max-width needToBeCentered">
        <div id="timerContainer">
          <p>{findingState}</p>
          {hasPlayerName && <p>{timer}</p>}
        </div>
        {showNameForm && (
          <form id="form" onSubmit={startGame}>
            <input
              type="text"
              id="name"
              value={inputName}
              onChange={handleInput}
              autoComplete="off"
              placeholder="Enter your name:"
            />
            <button type="submit">Start</button>
          </form>
        )}
      </div>
    </div>
  );
};

export default OpponentFinder;
