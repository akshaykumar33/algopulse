const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim();
const tokens = data.length ? data.split(/\s+/) : [];
let ptr = 0;

const readInt = () => parseInt(tokens[ptr++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function getOffsets(k) {
  const dr = [];
  const dc = [];
  for (let i = -k; i <= k; i++) {
    const rem = k - Math.abs(i);
    for (let j = -rem; j <= rem; j++) {
      if (i === 0 && j === 0) continue;
      dr.push(i);
      dc.push(j);
    }
  }
  return [dr, dc];
}

function bfs(grid, n, m, sr, sc, k) {
  const total = n * m;
  const dist = new Int32Array(total);
  dist.fill(-1);
  const start = sr * m + sc;
  dist[start] = 0;
  const q = new Int32Array(total);
  let head = 0;
  let tail = 0;
  q[tail++] = start;
  const [dr, dc] = getOffsets(k);
  const olen = dr.length;
  while (head < tail) {
    const cur = q[head++];
    const r = (cur / m) | 0;
    const c = cur - r * m;
    const nd = dist[cur] + 1;
    for (let i = 0; i < olen; i++) {
      const nr = r + dr[i];
      const nc = c + dc[i];
      if (nr >= 0 && nr < n && nc >= 0 && nc < m) {
        const nxt = nr * m + nc;
        if (grid[nxt] === 0 && dist[nxt] === -1) {
          dist[nxt] = nd;
          q[tail++] = nxt;
        }
      }
    }
  }
  return dist;
}

function solve() {
  if (!tokens.length) return;
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const m = readInt();
    const k1 = readInt();
    const k2 = readInt();
    const total = n * m;
    const grid = new Uint8Array(total);
    for (let i = 0; i < total; i++) grid[i] = readInt();
    const d1 = bfs(grid, n, m, 0, 0, k1);
    const d2 = bfs(grid, n, m, 0, m - 1, k2);
    let ans = 1000000000;
    for (let i = 0; i < total; i++) {
      if (d1[i] !== -1 && d2[i] !== -1) {
        const v = d1[i] > d2[i] ? d1[i] : d2[i];
        if (v < ans) ans = v;
      }
    }
    print(ans === 1000000000 ? -1 : ans);
  }
}

solve();
printAll();
