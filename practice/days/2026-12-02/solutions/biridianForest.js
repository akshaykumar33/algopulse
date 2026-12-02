const fs = require('fs');
const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;
const readInt = () => parseInt(tokens[ptr++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  if (tokens.length === 0 || tokens[0] === '') return;
  const r = readInt();
  const c = readInt();
  const grid = new Array(r);
  let sr = 0;
  let sc = 0;
  let er = 0;
  let ec = 0;
  for (let i = 0; i < r; i++) {
    const row = tokens[ptr++];
    grid[i] = row;
    for (let j = 0; j < c; j++) {
      const ch = row[j];
      if (ch === 'S') {
        sr = i;
        sc = j;
      } else if (ch === 'E') {
        er = i;
        ec = j;
      }
    }
  }

  const total = r * c;
  const dist = new Int32Array(total);
  dist.fill(-1);
  const q = new Int32Array(total);
  let head = 0;
  let tail = 0;
  const eIdx = er * c + ec;
  dist[eIdx] = 0;
  q[tail++] = eIdx;

  while (head < tail) {
    const u = q[head++];
    const d = dist[u] + 1;
    const x = (u / c) | 0;
    const y = u - x * c;
    if (x > 0) {
      const v = u - c;
      if (dist[v] === -1 && grid[x - 1][y] !== 'T') {
        dist[v] = d;
        q[tail++] = v;
      }
    }
    if (x + 1 < r) {
      const v = u + c;
      if (dist[v] === -1 && grid[x + 1][y] !== 'T') {
        dist[v] = d;
        q[tail++] = v;
      }
    }
    if (y > 0) {
      const v = u - 1;
      if (dist[v] === -1 && grid[x][y - 1] !== 'T') {
        dist[v] = d;
        q[tail++] = v;
      }
    }
    if (y + 1 < c) {
      const v = u + 1;
      if (dist[v] === -1 && grid[x][y + 1] !== 'T') {
        dist[v] = d;
        q[tail++] = v;
      }
    }
  }

  const maxD = dist[sr * c + sc];
  let ans = 0;
  for (let i = 0; i < r; i++) {
    const row = grid[i];
    const base = i * c;
    for (let j = 0; j < c; j++) {
      const ch = row.charCodeAt(j);
      if (ch >= 49 && ch <= 57) {
        const d = dist[base + j];
        if (d !== -1 && d <= maxD) {
          ans += ch - 48;
        }
      }
    }
  }
  print(ans);
}

solve();
printAll();
