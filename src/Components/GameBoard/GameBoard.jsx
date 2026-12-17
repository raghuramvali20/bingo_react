import React, { useState, useEffect, useContext, useRef } from "react";
import Cell from "./Cell";
import "./gameBoard.css";
import { useNavigate, useLocation } from "react-router-dom";
import { GameContext } from "../../contexts/GameContext";
import { PlayerContext } from "../../contexts/PlayerContext";
import { SocketContext } from "../../contexts/SocketContext";

const horizontalLinesArray = ["hor-1", "hor-2", "hor-3", "hor-4", "hor-5"];
const verticalLinesArray = ["ver-1", "ver-2", "ver-3", "ver-4", "ver-5"];
const crossLinesArray = ["cro-1", "cro-2"];

function BoardInitialization() {
    const numbers = new Set();
    while (numbers.size < 25) {
        numbers.add(Math.floor(Math.random() * 25) + 1);
    }
    return Array.from(numbers).map(num => ({
        value: num,
        isClicked: false
    }));
}

const GameBoard = () => {
    const { gameState, setGameState } = useContext(GameContext);
    const cells = gameState.cells;
    const [noOfLines, setNoOfLines] = useState(0);
    const [alertMessage, setAlertMessage] = useState("");
    const [timer, setTimer] = useState(30);
    const socket = useContext(SocketContext);
    const navigate = useNavigate();
    const location = useLocation();
    const winTimerId = useRef(null);
    const { setPlayerDetails } = useContext(PlayerContext);
    const cellsRef = useRef(cells);

    // Utility to update player-details in localStorage/context
    const updatePlayerDetails = (updates = {}) => {
        setPlayerDetails(prev => {
            let updated = { ...prev, ...updates };
            if (updates.incrementMatch) {
                updated.totalMatchesCount = (prev.totalMatchesCount || 0) + 1;
            }
            if (updates.incrementWin) {
                updated.matchesWon = (prev.matchesWon || 0) + 1;
            }
            if (updates.incrementLoss) {
                updated.matchesLost = (prev.matchesLost || 0) + 1;
            }
            delete updated.incrementMatch;
            delete updated.incrementWin;
            delete updated.incrementLoss;
            return updated;
        });
    };

    // Handle cell click
    const handleClick = (index, value) => {
        if (!cells || !gameState.currentTurn || cells[index].isClicked) {
            alert("wait for opponent");
            return;
        }
        const updated = [...cells];
        updated[index] = { ...updated[index], isClicked: true };
        setGameState(prev => ({
            ...prev,
            currentTurn: !prev.currentTurn,
            cells: updated
        }));
        socket.emit("cellClick", value);
    };

    // Calculate completed lines
    useEffect(() => {
        if (!cells) return;
        let completedLines = 0;
        [...horizontalLinesArray, ...verticalLinesArray, ...crossLinesArray].forEach(lineId => {
            const el = document.getElementById(lineId);
            if (el) el.style.display = "none";
        });

        // Horizontal
        for (let i = 0; i < 5; i++) {
            if (cells.slice(i * 5, i * 5 + 5).every(cell => cell.isClicked)) {
                completedLines++;
                document.getElementById(`hor-${i + 1}`).style.display = "block";
            }
        }
        // Vertical
        for (let col = 0; col < 5; col++) {
            if ([0, 1, 2, 3, 4].every(row => cells[col + row * 5].isClicked)) {
                document.getElementById(`ver-${col + 1}`).style.display = "block";
                completedLines++;
            }
        }
        // Diagonals
        if ([0, 6, 12, 18, 24].every(i => cells[i].isClicked)) {
            completedLines++;
            document.getElementById("cro-1").style.display = "block";
        }
        if ([4, 8, 12, 16, 20].every(i => cells[i].isClicked)) {
            completedLines++;
            document.getElementById("cro-2").style.display = "block";
        }

        setNoOfLines(completedLines);
        setGameState(prev => ({ ...prev, noOfLines: completedLines }));
    }, [cells, setGameState]);

    // Win condition
    useEffect(() => {
        if (noOfLines >= 5) {
            socket.emit("playerWinMessage");
            document.getElementById("alertMessage").style.display = "flex";
            setAlertMessage("you won the match");
            setGameState(prev => ({ ...prev, matchResult: "won" }));
            updatePlayerDetails({ incrementMatch: true });
            updatePlayerDetails({ incrementWin: true });

            if (winTimerId.current) clearInterval(winTimerId.current);
            winTimerId.current = setInterval(() => setTimer(prev => prev - 1), 1000);

            setTimeout(() => {
                clearInterval(winTimerId.current);
                socket.disconnect();
                navigate("/");
            }, 30000);

            // Reset board for UI
            const newCells = BoardInitialization();
            setGameState(prev => ({
                ...prev,
                cells: newCells
            }));
            setNoOfLines(0);
        }
    }, [noOfLines, socket, navigate, setGameState]);

    // Socket listeners for opponent events
    useEffect(() => {
        // Always use latest cells via ref
        const handleCellBroadcast = (value) => {
            const idx = cellsRef.current.findIndex(cell => cell.value === value);
            if (idx === -1) return;
            const updated = [...cellsRef.current];
            updated[idx] = { ...updated[idx], isClicked: true };
            setGameState(prev => ({
                ...prev,
                cells: updated,
                currentTurn: !prev.currentTurn
            }));
        };

        const handleOpponentWin = () => {
            document.getElementById("alertMessage").style.display = "flex";
            setAlertMessage("opponent won the game");
            setGameState(prev => ({ ...prev, matchResult: "lost" }));
            updatePlayerDetails({ incrementMatch: true });
            updatePlayerDetails({ incrementLoss: true });

            if (winTimerId.current) clearInterval(winTimerId.current);
            winTimerId.current = setInterval(() => setTimer(prev => prev - 1), 1000);

            setTimeout(() => {
                clearInterval(winTimerId.current);
                setGameState({});
                socket.disconnect();
                navigate("/");
            }, 30000);

            // Reset board for UI
            const newCells = BoardInitialization();
            setGameState(prev => ({
                ...prev,
                cells: newCells
            }));
            setNoOfLines(0);
        };

        const handleOpponentDisconnected = (message) => {
            document.getElementById("alertMessage").style.display = "flex";
            setAlertMessage(`${message.name || "Opponent"} is disconnected`);
            setGameState(prev => ({ ...prev, matchResult: "disconnected" }));
            updatePlayerDetails({ incrementMatch: true });

            if (winTimerId.current) clearInterval(winTimerId.current);
            winTimerId.current = setInterval(() => setTimer(prev => prev - 1), 1000);

            setTimeout(() => {
                clearInterval(winTimerId.current);
                setGameState({});
                socket.disconnect();
                navigate("/");
            }, 30000);
        };

        socket.on("cellBroadcast", handleCellBroadcast);
        socket.on("opponentWinMessage", handleOpponentWin);
        socket.on("opponentDisconnected", handleOpponentDisconnected);

        return () => {
            socket.off("cellBroadcast", handleCellBroadcast);
            socket.off("opponentWinMessage", handleOpponentWin);
            socket.off("opponentDisconnected", handleOpponentDisconnected);
        };
    }, [socket, navigate, setGameState]);

    // Manual exit
    const exitManually = () => {
        socket.disconnect();
        if (winTimerId.current) clearInterval(winTimerId.current);
        setGameState({});
        navigate("/");
    };

    // Handle forced disconnection
    useEffect(() => {
        if (socket.disconnected && gameState.cells) {
            document.getElementById("alertMessage").style.display = "flex";
            setAlertMessage("You are disconnected from the server");
            setGameState(prev => ({ ...prev, matchResult: "disconnected" }));
            updatePlayerDetails({ incrementMatch: true });

            if (winTimerId.current) clearInterval(winTimerId.current);
            winTimerId.current = setInterval(() => setTimer(prev => prev - 1), 1000);

            setTimeout(() => {
                clearInterval(winTimerId.current);
                setGameState({});
                navigate("/");
            }, 30000);
        }
    }, [socket, navigate, setGameState]);

    // Cleanup timer on unmount
    useEffect(() => {
        return () => {
            if (winTimerId.current) clearInterval(winTimerId.current);
        };
    }, []);

    useEffect(() => {
        cellsRef.current = cells;
    }, [cells]);

    useEffect(() => {
            const newCells = BoardInitialization();
            setGameState(prev => ({ ...prev, cells: newCells }));
        // eslint-disable-next-line
    }, []);

    // Handle socket disconnect on browser close or navigation
    useEffect(() => {
        const handleDisconnect = () => {
            if (socket && socket.connected) {
                socket.disconnect();
            }
        };

        window.addEventListener("beforeunload", handleDisconnect);
        window.addEventListener("popstate", handleDisconnect); // for browser navigation

        return () => {
            window.removeEventListener("beforeunload", handleDisconnect);
            window.removeEventListener("popstate", handleDisconnect);
        };
    }, [socket]);

    // This effect runs on every route change
    useEffect(() => {
        // This cleanup runs when the component is unmounted (i.e., route changes away from GameBoard)
        return () => {
            if (socket && socket.connected) {
                socket.disconnect();
            }
        };
    }, [location.pathname, socket]);

    return (
        <>
            <div id="gameBoard">
                {cells && cells.map((cell, index) => (
                    <Cell
                        key={index}
                        number={cell.value}
                        index={index}
                        clicked={cell.isClicked}
                        onClick={() => handleClick(index, cell.value)}
                    />
                ))}
                <div id="linesBoard">
                    <div id="horizontalLinesBoard">
                        {horizontalLinesArray.map((line, index) => (
                            <div
                                className="h-line"
                                id={line}
                                key={index}
                                style={{
                                    top: `${index * 20 + 3}%`,
                                    display: "none",
                                }}
                            ></div>
                        ))}
                    </div>
                    <div id="verticalLinesBoard">
                        {verticalLinesArray.map((line, index) => (
                            <div
                                className="v-line"
                                id={line}
                                key={index}
                                style={{
                                    left: `${index * 20 + 3}%`,
                                    display: "none",
                                }}
                            ></div>
                        ))}
                    </div>
                    <div id="crossLinesBoard">
                        {crossLinesArray.map((line, index) => (
                            <div
                                className="c-line"
                                id={line}
                                key={index}
                                style={{ display: "none" }}
                            ></div>
                        ))}
                    </div>
                </div>
            </div>
            <div id="alertMessage">
                <p>{alertMessage}</p>
                <p>Automatically exit in</p>
                <span>{timer} s</span>
                <button onClick={exitManually}>Click to exit</button>
            </div>
        </>
    );
};

export default GameBoard;
