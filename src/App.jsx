import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css';
import GamePage from './Pages/GamePage/GamePage';
import HomePage from './Pages/HomePage/HomePage';
import OpponentFinder from './Pages/gameStarterPage/OpponentFinder';
import FriendRoomGenerator from './Pages/gameStarterPage/FriendRoomGenaretor';
import { GameProvider } from './contexts/GameContext';
import { SocketProvider } from './contexts/SocketContext';
import { PlayerProvider } from './contexts/PlayerContext';

const App = () => {
  return (
    <BrowserRouter>
      <GameProvider>
        
          <Routes>
             <Route path="/" element={<HomePage />} />
             
            <Route path="/game" element={ 
               <SocketProvider>
                  <PlayerProvider>
                     <GamePage />
                  </PlayerProvider>
               </SocketProvider>
              }/>
            <Route path="/finding-opponent" element={
               <SocketProvider>
                  <PlayerProvider>
                     <OpponentFinder />
                  </PlayerProvider>
               </SocketProvider>
            }
               />
            <Route path="/friend-room-generator" element={
               <SocketProvider>
                  <FriendRoomGenerator />
               </SocketProvider>
              } />
          
          </Routes>
       
      </GameProvider>
    </BrowserRouter>
  );
}

export default App;
