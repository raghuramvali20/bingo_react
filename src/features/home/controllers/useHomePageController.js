import { useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { SocketContext } from "../../../shared/contexts/SocketContext";

const useHomePageController = () => {
  const navigate = useNavigate();
  const socket = useContext(SocketContext);

  useEffect(
    () => () => {
      if (socket && socket.connected) socket.disconnect();
    },
    [socket],
  );

  return {
    moveToOnlineGamePage: () => navigate("/finding-opponent"),
    moveToFriendGamePage: () => navigate("/friend-room-generator"),
    notifyFriendPlayUnavailable: () => alert("we will add this feature soon"),
  };
};

export default useHomePageController;
