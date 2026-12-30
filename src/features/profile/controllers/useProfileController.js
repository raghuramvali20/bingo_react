import { useState } from 'react';

const toCount = (value, fallback = 0) => (
  Number.isFinite(value) && value >= 0 ? value : fallback
);

const readProfile = () => {
  let storedUser;
  try {
    storedUser = window.localStorage.getItem('user');
  } catch {
    return {
      profile: null,
      error: 'Profile data is unavailable in this browser. Please sign in again.',
    };
  }

  if (!storedUser) {
    return { profile: null, error: '' };
  }

  let user;
  try {
    user = JSON.parse(storedUser);
  } catch {
    return {
      profile: null,
      error: 'Saved profile data could not be read. Please sign in again.',
    };
  }

  if (!user || typeof user !== 'object' || Array.isArray(user)) {
    return {
      profile: null,
      error: 'Saved profile data is invalid. Please sign in again.',
    };
  }

  const stats = user.stats && typeof user.stats === 'object' ? user.stats : {};

  return {
    profile: {
      displayName: typeof user.displayName === 'string' ? user.displayName : '',
      email: typeof user.email === 'string' ? user.email : '',
      coins: toCount(user.coins),
      createdAt: typeof user.createdAt === 'string' ? user.createdAt : '',
      lastSeen: typeof user.lastSeen === 'string' ? user.lastSeen : '',
      isOnline: user.isOnline === true,
      friends: Array.isArray(user.friends) ? user.friends : [],
      friendRequests: Array.isArray(user.friendRequests) ? user.friendRequests : [],
      stats: {
        gamesPlayed: toCount(stats.gamesPlayed),
        wins: toCount(stats.wins),
        losses: toCount(stats.losses),
        winsStreak: toCount(stats.winsStreak),
        level: toCount(stats.level, 1),
      },
    },
    error: '',
  };
};

const useProfileController = () => {
  const [profileState] = useState(readProfile);
  return profileState;
};

export default useProfileController;
