import React from "react";
import { Link } from "react-router-dom";
import useHomePageController from "../controllers/useHomePageController";
import "./homePage.css";

const HomePage = () => {
  const {
    moveToOnlineGamePage,
    notifyFriendPlayUnavailable,
  } = useHomePageController();

  return (
    <div className="home-page">
      <header className="home-header">
        <Link className="home-brand" to="/" aria-label="Bingo home">
          <img src="/bingo-logo.png" alt="" />
          <span>Bingo</span>
        </Link>
        <nav aria-label="Main navigation">
          <Link className="profile-nav-link" to="/profile">
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
            >
              <circle cx="12" cy="8" r="3.5" />
              <path d="M5 21a7 7 0 0 1 14 0" />
            </svg>
            <span>Profile</span>
          </Link>
        </nav>
      </header>

      <main className="home-main">
        <section className="home-hero" aria-labelledby="home-heading">
          <p className="home-eyebrow">YOUR NEXT GAME STARTS HERE</p>
          <h1 id="home-heading">Ready to call Bingo?</h1>
          <p>Pick a game mode and invite a little friendly competition.</p>
        </section>

        <section className="home-options" aria-labelledby="game-options-heading">
          <h2 id="game-options-heading">Choose how to play</h2>
          <div className="game-options-grid">
            <article className="game-option-card">
              <div className="game-option-art online-art" aria-hidden="true">
                <span>01</span>
                <span className="art-caption">QUICK MATCH</span>
              </div>
              <div className="game-option-content">
                <h3>Play online</h3>
                <p>Jump into a match and see who gets Bingo first.</p>
                <button className="game-option-button" onClick={moveToOnlineGamePage}>
                  Find a game
                  <span aria-hidden="true">→</span>
                </button>
              </div>
            </article>

            <article className="game-option-card">
              <div className="game-option-art friends-art" aria-hidden="true">
                <span>02</span>
                <span className="art-caption">COMING SOON</span>
              </div>
              <div className="game-option-content">
                <h3>Play with friends</h3>
                <p>Bring your friends together for a shared game night.</p>
                <button
                  className="game-option-button secondary"
                  onClick={notifyFriendPlayUnavailable}
                >
                  Play with friends
                  <span aria-hidden="true">→</span>
                </button>
              </div>
            </article>
          </div>
        </section>
      </main>
    </div>
  );
};

export default HomePage;
