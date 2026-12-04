import { positiveModulo } from '#dilatorily/advent-of-code/utility/positive-modulo';
import { toNumber } from '#dilatorily/advent-of-code/utility/to-number';

export const solution = (lines: string[]) => {
  let solution = 0;
  let dial = 50;

  lines.forEach((rotation) => {
    const distance = toNumber(rotation.slice(1));

    let distanceRemaining = distance;
    if (dial !== 0) {
      const distanceToZero = rotation.startsWith('L') ? dial : 100 - dial;
      if (distance >= distanceToZero) {
        distanceRemaining -= distanceToZero;
        solution += 1;
        dial = 0;
      }
    }

    while (distanceRemaining >= 100) {
      distanceRemaining -= 100;
      solution += 1;
    }

    dial = positiveModulo(
      rotation.startsWith('L') ? dial - distanceRemaining : dial + distanceRemaining,
      100,
    );
  });

  return solution;
};
