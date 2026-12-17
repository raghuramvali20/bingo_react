import React, { useEffect, useContext } from 'react'
import GameBoard from '../../Components/GameBoard/GameBoard'
import GameDetails from '../../Components/GameDetails/GameDetails'
import './gamePage.css'

const GamePage = () => {
  

  return (
    <div id='gamePage' className='page'>
        <div className="max-width gamePageContainer">
          <GameDetails />
          <GameBoard />
        </div>
    </div>
  )
}

export default GamePage