import React from 'react';
import { Link } from 'react-router-dom';
import './profilePage.css';

const ProfilePage = () => (
  <div className="profile-page">
    <header className="profile-header">
      <Link className="profile-brand" to="/">
        <img src="/bingo-logo.png" alt="" />
        <span>Bingo</span>
      </Link>
      <Link className="profile-home-link" to="/">
        Back to home
      </Link>
    </header>

    <main className="profile-main">
      <p className="profile-eyebrow">ACCOUNT</p>
      <h1>Your profile</h1>
      <section className="profile-empty-state" aria-labelledby="profile-empty-heading">
        <div className="profile-empty-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
            <circle cx="12" cy="8" r="3.5" />
            <path d="M5 21a7 7 0 0 1 14 0" />
          </svg>
        </div>
        <h2 id="profile-empty-heading">Your profile is ready</h2>
        <p>Profile details and game stats will appear here.</p>
      </section>
    </main>
  </div>
);

export default ProfilePage;
