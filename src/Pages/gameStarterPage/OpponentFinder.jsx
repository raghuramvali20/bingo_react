import React, { useState, useEffect, useContext} from 'react';
import { useNavigate } from 'react-router-dom';
import './gameStarterPage.css';
import { GameContext } from '../../contexts/GameContext';
import { SocketContext } from '../../contexts/SocketContext';
import {PlayerContext} from '../../contexts/PlayerContext';
// import socket from '../../socketConnection/socket';


 const generatePlayerId = () => {
        const ts = Date.now().toString(36); // timestamp in base36
        const rand = Math.random().toString(36).substr(2, 4); // 4 random chars
        return (ts + rand).substr(-8); // last 8 chars for brevity
    }

const OpponentFinder = () => {
    const {gameState, setGameState } = useContext(GameContext)
    const { playerDetails, setPlayerDetails } = useContext(PlayerContext);
    const [timer, setTimer] = useState("00:00");
    const [findingState, setFindingState] = useState('Finding Opponent...');
    const [inputName, setInputName] = useState("");
    const navigate = useNavigate();
    const socket = useContext(SocketContext)

    // On mount, retrieve name from localStorage if previously confirmed
    useEffect(() => {
        if(playerDetails && playerDetails.name !== ""){
            setGameState(prev => ({ ...prev, nameOfThePlayer: playerDetails.name}))
        }
    }, [setGameState, playerDetails]);


    //connecting to the server by finding opponent
    useEffect(()=>{
        if(socket && !socket.connected){
            socket.connect();
            console.log("connected")
        }
    },[])

    // Start the timer only after a name is confirmed
    useEffect(() => {
        if (playerDetails.name) {
            socket.emit("joinQueue", { name: playerDetails.name});
            const timerId = setInterval(() => {
                setTimer((prev) => {
                    const [minutes, seconds] = prev.split(":").map(Number);
                    let newSeconds = seconds + 1;
                    let newMinutes = minutes;
                    if (newSeconds >= 60) {
                        newSeconds = 0;
                        newMinutes += 1;
                    }
                    return `${String(newMinutes).padStart(2, '0')}:${String(newSeconds).padStart(2, '0')}`;
                });
            }, 1000);
            return () => clearInterval(timerId);
        }
    }, [playerDetails.name]);

    //socket.io useEffect
    useEffect(()=>{
        socket.on("matchFound",(message) => {
            setGameState(prev=>({...prev,
                currentTurn: message.currentTurn,
                roomId:message.roomId,
                nameOfTheOpponent: message.opponentName,
                matchCurrentState:"matchFound"
            }))
            setFindingState('Opponent Found');
            console.log(message)
        })
        socket.on('new',(message)=>{console.log(message)})
    },[socket, gameState])

    // When opponent was found then timer reset to the 00:00 and then automatically navigate to '/game' rout
    useEffect(() => {
        if (playerDetails.name && gameState.matchCurrentState === "matchFound") {
            socket.off("joinQueue")
            setGameState(prev=>({...prev,matchCurrentState:"matchOnGoing"}))
            setTimeout(() => {
                navigate('/game');
                setTimer("00:00"); // Optionally reset the timer
            }, 2000);
        }
    }, [timer, playerDetails.name, navigate, gameState]);

    const handleInput = (e) => {
        setInputName(e.target.value);
    };

    const startGame = (e) => {
        e.preventDefault();
        if(inputName.trim()){
            setPlayerDetails(prev => ({ ...prev, name: inputName.trim(), playerId: generatePlayerId() }));
            setGameState(prev => ({ ...prev, nameOfThePlayer: inputName.trim() }));
            }
        
        
    };

    // Generates a short unique ID (8 chars) using timestamp and random string
   

    return (
        <div className='page'>
            <div className='max-width needToBeCentered'>
                <div id='timerContainer'>
                    <p>{findingState}</p>
                    {/* Display timer only if name confirmed */}
                    {playerDetails.name && <p>{timer}</p>}
                </div>
                {/* Show the form only if name is not confirmed */}
                {!playerDetails.name    && playerDetails.name === '' && (
                    <form id="form" onSubmit={startGame}>
                        <input 
                            type="text" 
                            id='name' 
                            value={inputName}
                            onChange={handleInput} 
                            autoComplete='off'
                            placeholder='Enter your name:' 
                        />
                        <button type="submit">Start</button>
                    </form>
                )}
            </div>
        </div>
    );
};

export default OpponentFinder;