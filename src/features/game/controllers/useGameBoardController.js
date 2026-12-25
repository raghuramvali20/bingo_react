import { useContext, useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { GameContext } from "../../../shared/contexts/GameContext";
import { PlayerContext } from "../../../shared/contexts/PlayerContext";
import { SocketContext } from "../../../shared/contexts/SocketContext";
import { createBoard, getCompletedLineIds } from "../models/gameBoardModel";
import { updatePlayerDetails } from "../services/playerStatsService";

const useGameBoardController = () => {
  const { gameState, setGameState } = useContext(GameContext);
  const { setPlayerDetails } = useContext(PlayerContext);
  const socket = useContext(SocketContext);
  const navigate = useNavigate();
  const location = useLocation();
  const cells = gameState.cells;
  const [noOfLines, setNoOfLines] = useState(0);
  const [activeLineIds, setActiveLineIds] = useState([]);
  const [alertMessage, setAlertMessage] = useState("");
  const [timer, setTimer] = useState(30);
  const winTimerId = useRef(null);
  const cellsRef = useRef(cells);

  const startExitTimer = (clearGameState = false) => {
    if (winTimerId.current) clearInterval(winTimerId.current);
    winTimerId.current = setInterval(() => setTimer((previous) => previous - 1), 1000);

    setTimeout(() => {
      clearInterval(winTimerId.current);
      if (clearGameState) setGameState({});
      socket.disconnect();
      navigate("/");
    }, 30000);
  };

  const handleCellClick = (index, value) => {
    if (!cells || !gameState.currentTurn || cells[index].isClicked) {
      alert("wait for opponent");
      return;
    }
    const updated = [...cells];
    updated[index] = { ...updated[index], isClicked: true };
    setGameState((previous) => ({
      ...previous,
      currentTurn: !previous.currentTurn,
      cells: updated,
    }));
    socket.emit("cellClick", value);
  };

  useEffect(() => {
    if (!cells) return;
    const completedLineIds = getCompletedLineIds(cells);
    setActiveLineIds(completedLineIds);
    setNoOfLines(completedLineIds.length);
    setGameState((previous) => ({
      ...previous,
      noOfLines: completedLineIds.length,
    }));
  }, [cells, setGameState]);

  useEffect(() => {
    if (noOfLines >= 5) {
      socket.emit("playerWinMessage");
      setAlertMessage("you won the match");
      setGameState((previous) => ({ ...previous, matchResult: "won" }));
      updatePlayerDetails(setPlayerDetails, { incrementMatch: true });
      updatePlayerDetails(setPlayerDetails, { incrementWin: true });
      startExitTimer();

      setGameState((previous) => ({
        ...previous,
        cells: createBoard(),
      }));
      setNoOfLines(0);
    }
  }, [noOfLines, socket, navigate, setGameState, setPlayerDetails]);

  useEffect(() => {
    const handleCellBroadcast = (value) => {
      if (!cellsRef.current) return;
      const index = cellsRef.current.findIndex((cell) => cell.value === value);
      if (index === -1) return;
      const updated = [...cellsRef.current];
      updated[index] = { ...updated[index], isClicked: true };
      setGameState((previous) => ({
        ...previous,
        cells: updated,
        currentTurn: !previous.currentTurn,
      }));
    };

    const handleOpponentWin = () => {
      setAlertMessage("opponent won the game");
      setGameState((previous) => ({ ...previous, matchResult: "lost" }));
      updatePlayerDetails(setPlayerDetails, { incrementMatch: true });
      updatePlayerDetails(setPlayerDetails, { incrementLoss: true });
      startExitTimer(true);
      setGameState((previous) => ({
        ...previous,
        cells: createBoard(),
      }));
      setNoOfLines(0);
    };

    const handleOpponentDisconnected = (message) => {
      setAlertMessage(`${message.name || "Opponent"} is disconnected`);
      setGameState((previous) => ({
        ...previous,
        matchResult: "disconnected",
      }));
      updatePlayerDetails(setPlayerDetails, { incrementMatch: true });
      startExitTimer(true);
    };

    socket.on("cellBroadcast", handleCellBroadcast);
    socket.on("opponentWinMessage", handleOpponentWin);
    socket.on("opponentDisconnected", handleOpponentDisconnected);

    return () => {
      socket.off("cellBroadcast", handleCellBroadcast);
      socket.off("opponentWinMessage", handleOpponentWin);
      socket.off("opponentDisconnected", handleOpponentDisconnected);
    };
  }, [socket, navigate, setGameState, setPlayerDetails]);

  const exitManually = () => {
    socket.disconnect();
    if (winTimerId.current) clearInterval(winTimerId.current);
    setGameState({});
    navigate("/");
  };

  useEffect(() => {
    if (socket.disconnected && gameState.cells) {
      setAlertMessage("You are disconnected from the server");
      setGameState((previous) => ({
        ...previous,
        matchResult: "disconnected",
      }));
      updatePlayerDetails(setPlayerDetails, { incrementMatch: true });
      startExitTimer(true);
    }
  }, [socket, navigate, setGameState]);

  useEffect(
    () => () => {
      if (winTimerId.current) clearInterval(winTimerId.current);
    },
    [],
  );

  useEffect(() => {
    cellsRef.current = cells;
  }, [cells]);

  useEffect(() => {
    setGameState((previous) => ({ ...previous, cells: createBoard() }));
    // Board initialization intentionally runs only when the screen mounts.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const handleDisconnect = () => {
      if (socket && socket.connected) socket.disconnect();
    };

    window.addEventListener("beforeunload", handleDisconnect);
    window.addEventListener("popstate", handleDisconnect);
    return () => {
      window.removeEventListener("beforeunload", handleDisconnect);
      window.removeEventListener("popstate", handleDisconnect);
    };
  }, [socket]);

  useEffect(() => {
    return () => {
      if (socket && socket.connected) socket.disconnect();
    };
  }, [location.pathname, socket]);

  return {
    cells,
    activeLineIds,
    alertMessage,
    alertVisible: alertMessage !== "",
    timer,
    handleCellClick,
    exitManually,
  };
};

export default useGameBoardController;
