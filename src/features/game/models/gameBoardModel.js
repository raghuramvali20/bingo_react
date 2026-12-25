export const horizontalLines = ["hor-1", "hor-2", "hor-3", "hor-4", "hor-5"];
export const verticalLines = ["ver-1", "ver-2", "ver-3", "ver-4", "ver-5"];
export const crossLines = ["cro-1", "cro-2"];

export const createBoard = () => {
  const numbers = new Set();
  while (numbers.size < 25) {
    numbers.add(Math.floor(Math.random() * 25) + 1);
  }
  return Array.from(numbers).map((value) => ({
    value,
    isClicked: false,
  }));
};

export const getCompletedLineIds = (cells) => {
  if (!cells) return [];

  const completedLines = [];
  for (let row = 0; row < 5; row += 1) {
    if (cells.slice(row * 5, row * 5 + 5).every((cell) => cell.isClicked)) {
      completedLines.push(horizontalLines[row]);
    }
  }
  for (let column = 0; column < 5; column += 1) {
    if ([0, 1, 2, 3, 4].every((row) => cells[column + row * 5].isClicked)) {
      completedLines.push(verticalLines[column]);
    }
  }
  if ([0, 6, 12, 18, 24].every((index) => cells[index].isClicked)) {
    completedLines.push(crossLines[0]);
  }
  if ([4, 8, 12, 16, 20].every((index) => cells[index].isClicked)) {
    completedLines.push(crossLines[1]);
  }

  return completedLines;
};
