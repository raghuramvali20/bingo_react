import React, { useContext, useEffect } from 'react'
import './gameDetails.css'
import { GameContext } from '../../contexts/GameContext'
import { useState } from 'react'

const GameDetails = () => {


  const {gameState, setGameState} = useContext(GameContext)
  const [name, setName] =useState(gameState.nameOfThePlayer)
  const [playerProfile, setPlyerProfile]=useState(null)
  const [oppName ,setOppName] = useState(gameState.nameOfTheOpponent)
  let oppProfile =null

  useEffect(()=>{
    const playerSide = document.getElementById("player");
    const opponentSide = document.getElementById("oppPlayer")
    if(gameState.currentTurn){
      if(opponentSide.classList.contains('currentTurn')){
        opponentSide.classList.remove('currentTurn')
      }
      playerSide.classList.add("currentTurn")
    }
    else{
      if(playerSide.classList.contains('currentTurn')){
        playerSide.classList.remove('currentTurn')
      }
      opponentSide.classList.add("currentTurn")
    }
  },[gameState])
  
  return (
    <div id='gameDetails'>
      <div className="player" id='player'>
        <span>{name}</span>
        <img src={playerProfile} alt="" />
      </div>
      <div className="player" id='oppPlayer'>
        <span>{oppName}</span>
        <img src={oppProfile} alt="" />
      </div>
    </div>
  )
}

export default GameDetails