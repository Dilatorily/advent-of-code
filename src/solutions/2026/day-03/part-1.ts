const tree = '#';

export const solution = (lines: string[]) => {
  const grid = lines.map((line) => line.split(''));

  const maxHeight = grid.length;
  const maxWidth = grid[0].length;
  const maxSize = Math.min(maxHeight, maxWidth);

  let solution = 0;
  grid.forEach((line, rowIndex) => {
    line.forEach((topLeft, columnIndex) => {
      if (topLeft === tree) {
        const largestPossibleSquare = Math.min(maxSize - rowIndex, maxSize - columnIndex) - 1;
        for (let currentSize = largestPossibleSquare; currentSize > 0; currentSize -= 1) {
          const topRight = grid[rowIndex][columnIndex + currentSize];
          const bottomLeft = grid[rowIndex + currentSize][columnIndex];
          const bottomRight = grid[rowIndex + currentSize][columnIndex + currentSize];
          if (topRight === tree && bottomLeft === tree && bottomRight === tree) {
            solution += 1;
          }
        }
      }
    });
  });

  return solution;
};
