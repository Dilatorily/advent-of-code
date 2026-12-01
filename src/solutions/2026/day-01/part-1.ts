import { toNumber } from '#dilatorily/advent-of-code/utility/to-number';

export const solution = (lines: string[]) => {
  const map: Record<string, number> = {};

  lines.forEach((id) => {
    map[id] = (map[id] ?? 0) + 1;
  });

  return Object.entries(map)
    .toSorted(([, frequencyA], [, frequencyB]) => frequencyB - frequencyA)
    .slice(0, 3)
    .reduce((product, [mostCommonId]) => product * toNumber(mostCommonId), 1);
};
