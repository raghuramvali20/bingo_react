import React, { useContext, useEffect } from 'react'
import './homePage.css'
import { useNavigate } from 'react-router-dom'
import { SocketContext } from '../../contexts/SocketContext';

const HomePage = () => {
    const navigate = useNavigate()
    const socket = useContext(SocketContext);

    const moveToOnlineGamePage = () => {
        navigate(`/finding-opponent`);
    }
    const moveToFriendGamePage = ()=>{
        navigate('/friend-room-generator')
    }

    useEffect(() => {
        return () => {
            if (socket && socket.connected) {
                socket.disconnect();
            }
        };
    }, [socket]);

  return (
    <div className='page'>
       <div className="max-width" id='homePageContainer'>
         <main>
            <div className="starter">
                <div className='startBanner'>Play online</div>
                <button className='startButton' onClick={()=>moveToOnlineGamePage()}>Play Online</button>
            </div>
            <div className="starter">
                <div className='startBanner'>Play with friend</div>
                 <button 
                    className='startButton' 
                    style={{
                        cursor:"not-allowed"
                        }} 
                    onClick={()=>{
                        //moveToFriendGamePage()
                        alert("we will add this feature soon")
                    }}
                    >Play with Friends</button>
            </div>
        </main>
         <section>
                
         </section>
       </div>
    </div>
  )
}

export default HomePage