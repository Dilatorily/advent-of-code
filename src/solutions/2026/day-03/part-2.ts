const tree = '#';

export const solution = (lines: string[]) => {
  const grid = lines.map((line) => line.split(''));

  const maxHeight = grid.length;
  const maxWidth = grid[0].length;
  const maxSize = Math.min(maxHeight, maxWidth) - 1;

  let solution = 0;
  grid.forEach((line, rowIndex) => {
    line.forEach((topLeft, columnIndex) => {
      if (topLeft === tree) {
        for (let currentSize = maxSize; currentSize > 0; currentSize -= 1) {
          for (let rotationIndex = 0; rotationIndex < currentSize; rotationIndex += 1) {
            const topRightRowIndex = rowIndex + rotationIndex;
            const topRightColumnIndex = columnIndex + currentSize - rotationIndex;
            const bottomRightRowIndex = topRightRowIndex + currentSize - rotationIndex;
            const bottomRightColumnIndex = topRightColumnIndex - rotationIndex;
            const bottomLeftRowIndex = bottomRightRowIndex - rotationIndex;
            const bottomLeftColumnIndex = bottomRightColumnIndex - currentSize + rotationIndex;

            if (
              [topRightRowIndex, bottomLeftRowIndex, bottomRightRowIndex].every(
                (rowIndex) => rowIndex >= 0 && rowIndex < maxHeight,
              ) &&
              [topRightColumnIndex, bottomLeftColumnIndex, bottomRightColumnIndex].every(
                (columnIndex) => columnIndex >= 0 && columnIndex < maxWidth,
              )
            ) {
              const topRight = grid[topRightRowIndex][topRightColumnIndex];
              const bottomLeft = grid[bottomLeftRowIndex][bottomLeftColumnIndex];
              const bottomRight = grid[bottomRightRowIndex][bottomRightColumnIndex];
              if (topRight === tree && bottomLeft === tree && bottomRight === tree) {
                solution += 1;
              }
            }
          }
        }
      }
    });
  });

  return solution;
};
