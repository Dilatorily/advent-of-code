import { toNumber } from '#dilatorily/advent-of-code/utility/to-number';

export const solution = (lines: string[]) => {
  let solution = 0;
  let dial = 50;

  lines.forEach((rotation) => {
    const distance = toNumber(rotation.slice(1));
    dial = ((rotation.startsWith('L') ? dial - distance : dial + distance) + 100) % 100;
    if (dial === 0) {
      solution += 1;
    }
  });

  return solution;
};
