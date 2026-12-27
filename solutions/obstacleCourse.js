const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim();
const tokens = data.length ? data.split(/\s+/) : [];
let ptr = 0;

const readInt = () => parseInt(tokens[ptr++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  if (!tokens.length) return;
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const r = readInt();
    const R = readInt();
    const n = readInt();
    const x = new Float64Array(n);
    const y = new Float64Array(n);
    for (let i = 0; i < n; i++) {
      x[i] = readInt();
      y[i] = readInt();
    }
    const V = n + 2;
    const dist = new Float64Array(V);
    const vis = new Uint8Array(V);
    const INF = 1e18;
    for (let i = 0; i < V; i++) dist[i] = INF;
    dist[0] = 0;

    for (let iter = 0; iter < V; iter++) {
      let u = -1;
      let best = INF;
      for (let i = 0; i < V; i++) {
        if (!vis[i] && dist[i] < best) {
          best = dist[i];
          u = i;
        }
      }
      if (u === -1 || u === 1) break;
      vis[u] = 1;
      const du = dist[u];
      for (let v = 0; v < V; v++) {
        if (vis[v]) continue;
        let w = 0;
        if (u === 0 && v === 1) {
          w = R - r;
        } else if (u === 0) {
          const j = v - 2;
          w = Math.hypot(x[j], y[j]) - r;
        } else if (v === 1) {
          const i = u - 2;
          w = R - Math.hypot(x[i], y[i]);
        } else {
          const i = u - 2;
          const j = v - 2;
          w = Math.hypot(x[i] - x[j], y[i] - y[j]);
        }
        const cand = du > w ? du : w;
        if (cand < dist[v]) dist[v] = cand;
      }
    }
    print(dist[1].toFixed(3));
  }
}

solve();
printAll();
