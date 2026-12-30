var distanceBetweenBusStops = function(distance, start, destination) {
  if (start > destination) {
    const tmp = start;
    start = destination;
    destination = tmp;
  }
  let total = 0;
  let cw = 0;
  for (let i = 0; i < distance.length; i++) {
    total += distance[i];
    if (i >= start && i < destination) {
      cw += distance[i];
    }
  }
  return Math.min(cw, total - cw);
};
