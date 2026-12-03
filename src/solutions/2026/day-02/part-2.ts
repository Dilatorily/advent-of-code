const waypoints = 'roygbv';

export const solution = (lines: string[]) => {
  const order = [waypoints[0], ...waypoints.slice(1).split('').reverse()];
  const frequencies: Record<string, number> = {};

  lines[0].split('').forEach((waypoint) => {
    frequencies[waypoint] = (frequencies[waypoint] ?? 0) + 1;
  });

  let distance = 0;
  let waypoint = order[0];
  order.forEach((nextWaypoint) => {
    if (frequencies[nextWaypoint] > 0 && nextWaypoint !== order[0]) {
      distance +=
        (waypoints.indexOf(nextWaypoint) - waypoints.indexOf(waypoint) + waypoints.length) %
        waypoints.length;
      frequencies[nextWaypoint] -= 1;
      waypoint = nextWaypoint;
    }

    if (frequencies[nextWaypoint] > 0) {
      distance += frequencies[nextWaypoint] * waypoints.length;
    }
  });

  return distance;
};
