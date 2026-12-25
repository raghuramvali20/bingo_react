import { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { GameContext } from "../../../shared/contexts/GameContext";
import { PlayerContext } from "../../../shared/contexts/PlayerContext";
import { SocketContext } from "../../../shared/contexts/SocketContext";
import { generatePlayerId } from "../../../shared/services/playerService";

const useOpponentFinderController = () => {
  const { gameState, setGameState } = useContext(GameContext);
  const { playerDetails, setPlayerDetails } = useContext(PlayerContext);
  const [timer, setTimer] = useState("00:00");
  const [findingState, setFindingState] = useState("Finding Opponent...");
  const [inputName, setInputName] = useState("");
  const navigate = useNavigate();
  const socket = useContext(SocketContext);

  useEffect(() => {
    if (playerDetails && playerDetails.name !== "") {
      setGameState((previous) => ({
        ...previous,
        nameOfThePlayer: playerDetails.name,
      }));
    }
  }, [setGameState, playerDetails]);

  useEffect(() => {
    if (socket && !socket.connected) {
      socket.connect();
      console.log("connected");
    }
  }, []);

  useEffect(() => {
    if (playerDetails.name) {
      socket.emit("joinQueue", { name: playerDetails.name });
      const timerId = setInterval(() => {
        setTimer((previous) => {
          const [minutes, seconds] = previous.split(":").map(Number);
          let newSeconds = seconds + 1;
          let newMinutes = minutes;
          if (newSeconds >= 60) {
            newSeconds = 0;
            newMinutes += 1;
          }
          return `${String(newMinutes).padStart(2, "0")}:${String(
            newSeconds,
          ).padStart(2, "0")}`;
        });
      }, 1000);
      return () => clearInterval(timerId);
    }
  }, [playerDetails.name]);

  useEffect(() => {
    socket.on("matchFound", (message) => {
      setGameState((previous) => ({
        ...previous,
        currentTurn: message.currentTurn,
        roomId: message.roomId,
        nameOfTheOpponent: message.opponentName,
        matchCurrentState: "matchFound",
      }));
      setFindingState("Opponent Found");
      console.log(message);
    });
    socket.on("new", (message) => {
      console.log(message);
    });
  }, [socket, gameState]);

  useEffect(() => {
    if (playerDetails.name && gameState.matchCurrentState === "matchFound") {
      socket.off("joinQueue");
      setGameState((previous) => ({
        ...previous,
        matchCurrentState: "matchOnGoing",
      }));
      setTimeout(() => {
        navigate("/game");
        setTimer("00:00");
      }, 2000);
    }
  }, [timer, playerDetails.name, navigate, gameState]);

  const startGame = (event) => {
    event.preventDefault();
    if (inputName.trim()) {
      setPlayerDetails((previous) => ({
        ...previous,
        name: inputName.trim(),
        playerId: generatePlayerId(),
      }));
      setGameState((previous) => ({
        ...previous,
        nameOfThePlayer: inputName.trim(),
      }));
    }
  };

  const handleInput = (event) => {
    setInputName(event.target.value);
  };

  return {
    timer,
    findingState,
    inputName,
    hasPlayerName: Boolean(playerDetails.name),
    showNameForm: !playerDetails.name && playerDetails.name === "",
    handleInput,
    startGame,
  };
};

export default useOpponentFinderController;
