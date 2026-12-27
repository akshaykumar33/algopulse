var numBusesToDestination = function(routes, source, target) {
  if (source === target) return 0;

  const stopToRoutes = new Map();
  const m = routes.length;
  for (let i = 0; i < m; i++) {
    const route = routes[i];
    for (let j = 0; j < route.length; j++) {
      const stop = route[j];
      let list = stopToRoutes.get(stop);
      if (!list) {
        list = [];
        stopToRoutes.set(stop, list);
      }
      list.push(i);
    }
  }

  const startRoutes = stopToRoutes.get(source);
  if (!startRoutes || !stopToRoutes.has(target)) return -1;

  const visRoute = new Uint8Array(m);
  const visStop = new Set([source]);
  const q = [];
  const dist = [];

  for (let i = 0; i < startRoutes.length; i++) {
    const r = startRoutes[i];
    visRoute[r] = 1;
    q.push(r);
    dist.push(1);
  }

  let head = 0;
  while (head < q.length) {
    const r = q[head];
    const d = dist[head];
    head++;
    const route = routes[r];
    for (let i = 0; i < route.length; i++) {
      const stop = route[i];
      if (stop === target) return d;
      if (visStop.has(stop)) continue;
      visStop.add(stop);
      const nextRoutes = stopToRoutes.get(stop);
      for (let j = 0; j < nextRoutes.length; j++) {
        const nr = nextRoutes[j];
        if (!visRoute[nr]) {
          visRoute[nr] = 1;
          q.push(nr);
          dist.push(d + 1);
        }
      }
    }
  }

  return -1;
};
