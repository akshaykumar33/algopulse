var secondMinimum = function(n, edges, time, change) {
  const adj = Array.from({ length: n + 1 }, () => []);
  for (let i = 0; i < edges.length; i++) {
    const u = edges[i][0];
    const v = edges[i][1];
    adj[u].push(v);
    adj[v].push(u);
  }

  const dist1 = new Int32Array(n + 1).fill(-1);
  const dist2 = new Int32Array(n + 1).fill(-1);
  const qu = new Int32Array(2 * n + 5);
  const qd = new Int32Array(2 * n + 5);
  let head = 0;
  let tail = 0;

  dist1[1] = 0;
  qu[tail] = 1;
  qd[tail] = 0;
  tail++;

  while (head < tail) {
    const u = qu[head];
    const d = qd[head];
    head++;
    const nd = d + 1;
    const nb = adj[u];
    for (let i = 0; i < nb.length; i++) {
      const v = nb[i];
      if (dist1[v] === -1) {
        dist1[v] = nd;
        qu[tail] = v;
        qd[tail] = nd;
        tail++;
      } else if (dist2[v] === -1 && nd > dist1[v]) {
        dist2[v] = nd;
        if (v === n) {
          head = tail;
          break;
        }
        qu[tail] = v;
        qd[tail] = nd;
        tail++;
      }
    }
  }

  const steps = dist2[n];
  let t = 0;
  for (let i = 0; i < steps; i++) {
    const k = Math.floor(t / change);
    if ((k & 1) === 1) t = (k + 1) * change;
    t += time;
  }

  return t;
};

if (require.main === module) {
  const fs = require('fs');
  try {
    const raw = fs.readFileSync(0, 'utf-8').trim();
    if (raw) {
      const parsed = JSON.parse(raw);
      console.log(JSON.stringify(secondMinimum(parsed[0], parsed[1], parsed[2], parsed[3])));
    }
  } catch (e) {}
}

module.exports = secondMinimum;
