import React from 'react';
import { Link } from 'react-router-dom';
import useProfileController from '../controllers/useProfileController';
import './profilePage.css';

const formatNumber = (value) => new Intl.NumberFormat().format(value);

const formatDate = (value) => {
  if (!value) return 'Not available';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return 'Not available';

  return new Intl.DateTimeFormat(undefined, {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(date);
};

const getInitials = (displayName) => (
  displayName
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase() || 'B'
);

const ProfilePage = () => {
  const { profile, error, storageError } = useProfileController();
  const displayName = profile?.displayName || 'Bingo player';

  return (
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

        {storageError && (
          <div className="profile-notice" role="status">{storageError}</div>
        )}
        {error ? (
          <div className="profile-error" role="alert">{error}</div>
        ) : !profile ? (
          <section className="profile-empty-state" aria-labelledby="profile-empty-heading">
            <div className="profile-empty-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                <circle cx="12" cy="8" r="3.5" />
                <path d="M5 21a7 7 0 0 1 14 0" />
              </svg>
            </div>
            <h2 id="profile-empty-heading">Sign in to see your profile</h2>
            <p>Your account details, coins, and game stats will appear here.</p>
            <Link className="profile-signin-link" to="/login">Sign in</Link>
          </section>
        ) : (
          <div className="profile-dashboard">
            <section className="profile-identity" aria-label="Player account">
              <div className="profile-avatar" aria-hidden="true">
                {getInitials(displayName)}
              </div>
              <div className="profile-identity-copy">
                <h2>{displayName}</h2>
                <p>{profile.email || 'No email available'}</p>
              </div>
              <span className={`profile-status${profile.isOnline ? ' is-online' : ''}`}>
                <span aria-hidden="true" />
                {profile.isOnline ? 'Online' : 'Offline'}
              </span>
            </section>

            <section className="profile-overview" aria-label="Account overview">
              <article className="profile-coins-card">
                <p className="profile-card-label">COINS</p>
                <p className="profile-coins-value">{formatNumber(profile.coins)}</p>
                <p className="profile-card-note">Your Bingo balance</p>
              </article>
              <article className="profile-account-card">
                <div>
                  <span>Member since</span>
                  <strong>{formatDate(profile.createdAt)}</strong>
                </div>
                <div>
                  <span>Last seen</span>
                  <strong>{profile.isOnline ? 'Online now' : formatDate(profile.lastSeen)}</strong>
                </div>
              </article>
            </section>

            <section className="profile-section" aria-labelledby="profile-stats-heading">
              <div className="profile-section-heading">
                <div>
                  <p className="profile-eyebrow">AT A GLANCE</p>
                  <h2 id="profile-stats-heading">Game stats</h2>
                </div>
                <span className="profile-level">Level {formatNumber(profile.stats.level)}</span>
              </div>
              <div className="profile-stats-grid">
                <article className="profile-stat-card">
                  <span>Games played</span>
                  <strong>{formatNumber(profile.stats.gamesPlayed)}</strong>
                </article>
                <article className="profile-stat-card">
                  <span>Wins</span>
                  <strong>{formatNumber(profile.stats.wins)}</strong>
                </article>
                <article className="profile-stat-card">
                  <span>Losses</span>
                  <strong>{formatNumber(profile.stats.losses)}</strong>
                </article>
                <article className="profile-stat-card">
                  <span>Win streak</span>
                  <strong>{formatNumber(profile.stats.winsStreak)}</strong>
                </article>
              </div>
            </section>

            <section className="profile-section" aria-labelledby="profile-community-heading">
              <div className="profile-section-heading">
                <div>
                  <p className="profile-eyebrow">PLAY TOGETHER</p>
                  <h2 id="profile-community-heading">Your community</h2>
                </div>
              </div>
              <div className="profile-community-grid">
                <article className="profile-community-card">
                  <span>Friends</span>
                  <strong>{formatNumber(profile.friends.length)}</strong>
                  <p>{profile.friends.length === 0 ? 'Your friend list is empty for now.' : 'Players in your friend list.'}</p>
                </article>
                <article className="profile-community-card">
                  <span>Friend requests</span>
                  <strong>{formatNumber(profile.friendRequests.length)}</strong>
                  <p>{profile.friendRequests.length === 0 ? 'You have no pending requests.' : 'Requests waiting for you.'}</p>
                </article>
              </div>
            </section>
          </div>
        )}
      </main>
    </div>
  );
};

export default ProfilePage;
