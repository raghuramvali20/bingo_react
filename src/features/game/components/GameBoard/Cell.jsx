import React from "react";
const Cell = ({ number, clicked, onClick }) => (
  <div
    className={`cell ${clicked ? "clicked" : "un-clicked"}`}
    onClick={onClick}
  >
    {number}
  </div>
);

export default Cell;
