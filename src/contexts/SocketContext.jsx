import React, { createContext, useMemo } from 'react';
import { io } from "socket.io-client";

export const SocketContext = createContext(null);

export const SocketProvider = ({ children }) => {
  const socket = useMemo(() => {
    let playerId = null;
    try {
      const details = JSON.parse(window.localStorage.getItem('player-details'));
      playerId = details?.playerId;
    } catch {}
    return io("http://192.169.17.101:3000", {
      transports: ["websocket"],
      reconnection: true,
      query: { playerId } // <-- send playerId in query
    });
  }, []);

  return (
    <SocketContext.Provider value={socket}>
      {children}
    </SocketContext.Provider>
  );
};