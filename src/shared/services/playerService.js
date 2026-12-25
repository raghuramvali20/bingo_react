export const generatePlayerId = () => {
  const ts = Date.now().toString(36);
  const rand = Math.random().toString(36).substr(2, 4);
  return (ts + rand).substr(-8);
};
