import { io } from "socket.io-client";
import { BACKEND_URL } from "../config/config";

export const createSocket = () => {
  let playerId = null;
  try {
    const details = JSON.parse(window.localStorage.getItem("player-details"));
    playerId = details?.playerId;
  } catch {}

  return io(BACKEND_URL, {
    transports: ["websocket"],
    reconnection: true,
    query: { playerId },
  });
};
