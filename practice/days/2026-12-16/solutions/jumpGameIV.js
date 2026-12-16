var minJumps = function(arr) {
  const n = arr.length;
  if (n <= 1) return 0;
  const map = new Map();
  for (let i = 0; i < n; i++) {
    let list = map.get(arr[i]);
    if (!list) { list = []; map.set(arr[i], list); }
    list.push(i);
  }
  const dist = new Int32Array(n).fill(-1);
  const q = new Int32Array(n);
  let qh = 0, qt = 0;
  dist[0] = 0;
  q[qt++] = 0;
  while (qh < qt) {
    const u = q[qh++];
    if (u === n - 1) return dist[u];
    const d = dist[u] + 1;
    if (u + 1 < n && dist[u + 1] === -1) {
      dist[u + 1] = d;
      q[qt++] = u + 1;
    }
    if (u - 1 >= 0 && dist[u - 1] === -1) {
      dist[u - 1] = d;
      q[qt++] = u - 1;
    }
    const list = map.get(arr[u]);
    if (list) {
      for (let i = 0; i < list.length; i++) {
        const v = list[i];
        if (dist[v] === -1) {
          dist[v] = d;
          q[qt++] = v;
        }
      }
      map.delete(arr[u]);
    }
  }
  return -1;
};
