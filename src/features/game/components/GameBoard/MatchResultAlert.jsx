import React from "react";
const MatchResultAlert = ({ message, timer, visible, onExit }) => (
  <div id="alertMessage" className={visible ? "visible" : ""}>
    <p>{message}</p>
    <p>Automatically exit in</p>
    <span>{timer} s</span>
    <button onClick={onExit}>Click to exit</button>
  </div>
);

export default MatchResultAlert;
