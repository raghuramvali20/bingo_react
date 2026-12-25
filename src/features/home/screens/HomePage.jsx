import React from "react";
import useHomePageController from "../controllers/useHomePageController";
import "./homePage.css";

const HomePage = () => {
  const {
    moveToOnlineGamePage,
    notifyFriendPlayUnavailable,
  } = useHomePageController();

  return (
    <div className="page">
      <div className="max-width" id="homePageContainer">
        <main>
          <div className="starter">
            <div className="startBanner">Play online</div>
            <button className="startButton" onClick={moveToOnlineGamePage}>
              Play Online
            </button>
          </div>
          <div className="starter">
            <div className="startBanner">Play with friend</div>
            <button
              className="startButton"
              style={{ cursor: "not-allowed" }}
              onClick={notifyFriendPlayUnavailable}
            >
              Play with Friends
            </button>
          </div>
        </main>
        <section />
      </div>
    </div>
  );
};

export default HomePage;
