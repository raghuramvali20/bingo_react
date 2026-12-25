import React from "react";
import {
  crossLines,
  horizontalLines,
  verticalLines,
} from "../../models/gameBoardModel";

const BoardLines = ({ activeLineIds }) => (
  <div id="linesBoard">
    <div id="horizontalLinesBoard">
      {horizontalLines.map((line, index) => (
        <div
          className="h-line"
          id={line}
          key={line}
          style={{
            top: `${index * 20 + 3}%`,
            display: activeLineIds.includes(line) ? "block" : "none",
          }}
        />
      ))}
    </div>
    <div id="verticalLinesBoard">
      {verticalLines.map((line, index) => (
        <div
          className="v-line"
          id={line}
          key={line}
          style={{
            left: `${index * 20 + 3}%`,
            display: activeLineIds.includes(line) ? "block" : "none",
          }}
        />
      ))}
    </div>
    <div id="crossLinesBoard">
      {crossLines.map((line) => (
        <div
          className="c-line"
          id={line}
          key={line}
          style={{ display: activeLineIds.includes(line) ? "block" : "none" }}
        />
      ))}
    </div>
  </div>
);

export default BoardLines;
