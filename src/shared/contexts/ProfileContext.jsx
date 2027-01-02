import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';

const toCount = (value, fallback = 0) => (
  Number.isFinite(value) && value >= 0 ? value : fallback
);

const normalizeProfile = (user) => {
  if (!user || typeof user !== 'object' || Array.isArray(user)) {
    return {
      profile: null,
      error: 'Saved profile data is invalid. Please sign in again.',
      storageError: '',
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
    storageError: '',
  };
};

const readStoredProfile = () => {
  let storedUser;
  try {
    storedUser = window.localStorage.getItem('user');
  } catch {
    return {
      profile: null,
      error: 'Profile data is unavailable in this browser. Please sign in again.',
      storageError: '',
    };
  }

  if (!storedUser) {
    return { profile: null, error: '', storageError: '' };
  }

  try {
    return normalizeProfile(JSON.parse(storedUser));
  } catch {
    return {
      profile: null,
      error: 'Saved profile data could not be read. Please sign in again.',
      storageError: '',
    };
  }
};

const ProfileContext = createContext(null);

export const ProfileProvider = ({ children }) => {
  const [profileState, setProfileState] = useState(readStoredProfile);

  useEffect(() => {
    if (!profileState.profile) return;

    try {
      window.localStorage.setItem('user', JSON.stringify(profileState.profile));
    } catch {
      setProfileState((currentState) => ({
        ...currentState,
        storageError: 'Profile changes are available for this session but could not be saved.',
      }));
    }
  }, [profileState.profile]);

  const setProfile = useCallback((user) => {
    setProfileState(normalizeProfile(user));
  }, []);

  const clearProfile = useCallback(() => {
    try {
      window.localStorage.removeItem('user');
      setProfileState({ profile: null, error: '', storageError: '' });
    } catch {
      setProfileState((currentState) => ({
        ...currentState,
        storageError: 'The saved profile could not be cleared.',
      }));
    }
  }, []);

  const value = useMemo(
    () => ({ ...profileState, setProfile, clearProfile }),
    [profileState, setProfile, clearProfile],
  );

  return <ProfileContext.Provider value={value}>{children}</ProfileContext.Provider>;
};

export const useProfile = () => {
  const context = useContext(ProfileContext);
  if (!context) {
    throw new Error('useProfile must be used within a ProfileProvider.');
  }
  return context;
};
