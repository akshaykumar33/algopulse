var minRefuelStops = function(target, startFuel, stations) {
  const h = [];
  const push = (val) => {
    h.push(val);
    let i = h.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (h[p] >= h[i]) break;
      const tmp = h[p];
      h[p] = h[i];
      h[i] = tmp;
      i = p;
    }
  };
  const pop = () => {
    const top = h[0];
    const last = h.pop();
    if (h.length > 0) {
      h[0] = last;
      let i = 0;
      const n = h.length;
      while (true) {
        let best = i;
        const l = (i << 1) + 1;
        const r = l + 1;
        if (l < n && h[l] > h[best]) best = l;
        if (r < n && h[r] > h[best]) best = r;
        if (best === i) break;
        const tmp = h[i];
        h[i] = h[best];
        h[best] = tmp;
        i = best;
      }
    }
    return top;
  };
  let fuel = startFuel;
  let stops = 0;
  let idx = 0;
  const n = stations.length;
  while (fuel < target) {
    while (idx < n && stations[idx][0] <= fuel) {
      push(stations[idx][1]);
      idx++;
    }
    if (h.length === 0) return -1;
    fuel += pop();
    stops++;
  }
  return stops;
};
