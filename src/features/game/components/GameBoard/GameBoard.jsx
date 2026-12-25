import React from "react";
import Cell from "./Cell";
import BoardLines from "./BoardLines";
import MatchResultAlert from "./MatchResultAlert";
import "./gameBoard.css";

const GameBoard = ({
  cells,
  activeLineIds,
  alertMessage,
  alertVisible,
  timer,
  handleCellClick,
  onExit,
}) => (
  <>
    <div id="gameBoard">
      {cells &&
        cells.map((cell, index) => (
          <Cell
            key={index}
            number={cell.value}
            clicked={cell.isClicked}
            onClick={() => handleCellClick(index, cell.value)}
          />
        ))}
      <BoardLines activeLineIds={activeLineIds} />
    </div>
    <MatchResultAlert
      message={alertMessage}
      timer={timer}
      visible={alertVisible}
      onExit={onExit}
    />
  </>
);

export default GameBoard;
