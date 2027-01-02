import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './styles/global.css';
import GamePage from './features/game/screens/GamePage';
import HomePage from './features/home/screens/HomePage';
import OpponentFinder from './features/matchmaking/screens/OpponentFinder';
import FriendRoomGenerator from './features/matchmaking/screens/FriendRoomGenerator';
import { GameProvider } from './shared/contexts/GameContext';
import { SocketProvider } from './shared/contexts/SocketContext';
import { PlayerProvider } from './shared/contexts/PlayerContext';
import LoginPage from './features/auth/screens/LoginPage';
import SignUpPage from './features/auth/screens/SignUpPage';
import ProfilePage from './features/profile/screens/ProfilePage';
import { ProfileProvider } from './shared/contexts/ProfileContext';

const App = () => {
  return (
    <BrowserRouter>
      <ProfileProvider>
        <GameProvider>

          <Routes>
            <Route path='/login' element={<LoginPage/>} />
            <Route path='/signup' element={<SignUpPage/>} />
            <Route path="/profile" element={<ProfilePage />} />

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
      </ProfileProvider>
    </BrowserRouter>
  );
}

export default App;
