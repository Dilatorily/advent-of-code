const waypoints = 'roygbv';

export const solution = (lines: string[]) => {
  let index = 0;
  let distance = 0;

  lines[0].split('').forEach((waypoint) => {
    const newIndex = waypoints.indexOf(waypoint);
    if (newIndex <= index) {
      distance += waypoints.length - index + newIndex;
    } else {
      distance += newIndex - index;
    }
    index = newIndex;
  });

  return distance;
};
