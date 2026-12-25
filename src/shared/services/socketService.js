import { io } from "socket.io-client";

export const createSocket = () => {
  let playerId = null;
  try {
    const details = JSON.parse(window.localStorage.getItem("player-details"));
    playerId = details?.playerId;
  } catch {}

  return io("http://localhost:3000", {
    transports: ["websocket"],
    reconnection: true,
    query: { playerId },
  });
};
