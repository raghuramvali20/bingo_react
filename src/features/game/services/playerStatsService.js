export const updatePlayerDetails = (setPlayerDetails, updates = {}) => {
  setPlayerDetails((previous) => {
    const updated = { ...previous, ...updates };
    if (updates.incrementMatch) {
      updated.totalMatchesCount = (previous.totalMatchesCount || 0) + 1;
    }
    if (updates.incrementWin) {
      updated.matchesWon = (previous.matchesWon || 0) + 1;
    }
    if (updates.incrementLoss) {
      updated.matchesLost = (previous.matchesLost || 0) + 1;
    }
    delete updated.incrementMatch;
    delete updated.incrementWin;
    delete updated.incrementLoss;
    return updated;
  });
};
