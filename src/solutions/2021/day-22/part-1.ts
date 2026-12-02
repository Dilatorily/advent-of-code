interface Cube {
  power: number;
  x: [number, number];
  y: [number, number];
  z: [number, number];
}

const initializeRegion = (x: [number, number], y: [number, number], z: [number, number]) => {
  const region: Record<number, Record<number, Record<number, boolean>>> = {};

  for (let i = x[0]; i <= x[1]; i += 1) {
    region[i] = {};
    for (let j = y[0]; j <= y[1]; j += 1) {
      region[i][j] = {};
      for (let k = z[0]; k <= z[1]; k += 1) {
        region[i][j][k] = false;
      }
    }
  }

  return region;
};

const reboot = (
  steps: Cube[],
  boundaries: [[number, number], [number, number], [number, number]] = [
    [-50, 50],
    [-50, 50],
    [-50, 50],
  ],
) => {
  const region = initializeRegion(...boundaries);

  steps.forEach(({ power, x, y, z }) => {
    const minimumX = Math.max(x[0], boundaries[0][0]);
    const maximumX = Math.min(x[1], boundaries[0][1]);
    const minimumY = Math.max(y[0], boundaries[1][0]);
    const maximumY = Math.min(y[1], boundaries[1][1]);
    const minimumZ = Math.max(z[0], boundaries[2][0]);
    const maximumZ = Math.min(z[1], boundaries[2][1]);

    for (let i = minimumX; i <= maximumX; i += 1) {
      for (let j = minimumY; j <= maximumY; j += 1) {
        for (let k = minimumZ; k <= maximumZ; k += 1) {
          region[i][j][k] = power === 1;
        }
      }
    }
  });

  return Object.values(region).flatMap((x) =>
    Object.values(x).flatMap((y) => Object.values(y).filter((z) => z)),
  ).length;
};

export const solution = (lines: string[]) => {
  const steps = lines.map((step) => {
    const power = step.split(' ')[0] === 'on' ? 1 : 0;
    const x = step
      .split('x=')[1]
      .split(',')[0]
      .split('..')
      .map((number) => parseInt(number, 10)) as [number, number];
    const y = step
      .split('y=')[1]
      .split(',')[0]
      .split('..')
      .map((number) => parseInt(number, 10)) as [number, number];
    const z = step
      .split('z=')[1]
      .split(',')[0]
      .split('..')
      .map((number) => parseInt(number, 10)) as [number, number];
    return { power, x, y, z };
  });

  return reboot(steps);
};
