const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const heroes = ['Anka', 'Chapay', 'Cleo', 'Troll', 'Dracul', 'Snowy', 'Hexadecimal'];
  const idxMap = new Map();
  for (let i = 0; i < 7; i++) idxMap.set(heroes[i], i);
  const n = parseInt(toks[ptr++], 10);
  const adj = Array.from({ length: 7 }, () => new Uint8Array(7));
  for (let i = 0; i < n; i++) {
    const u = idxMap.get(toks[ptr++]);
    ptr++;
    const v = idxMap.get(toks[ptr++]);
    adj[u][v] = 1;
  }
  const boss = [parseInt(toks[ptr++], 10), parseInt(toks[ptr++], 10), parseInt(toks[ptr++], 10)];
  let bestDiff = Infinity;
  let bestLike = -1;
  const team = new Int32Array(7);
  for (let mask = 0; mask < 2187; mask++) {
    let m = mask;
    const sz = [0, 0, 0];
    for (let i = 0; i < 7; i++) {
      const t = m % 3;
      m = (m / 3) | 0;
      team[i] = t;
      sz[t]++;
    }
    if (sz[0] === 0 || sz[1] === 0 || sz[2] === 0) continue;
    const e0 = Math.floor(boss[0] / sz[0]);
    const e1 = Math.floor(boss[1] / sz[1]);
    const e2 = Math.floor(boss[2] / sz[2]);
    const diff = Math.max(e0, e1, e2) - Math.min(e0, e1, e2);
    if (diff > bestDiff) continue;
    let like = 0;
    for (let i = 0; i < 7; i++) {
      for (let j = 0; j < 7; j++) {
        if (team[i] === team[j] && adj[i][j]) like++;
      }
    }
    if (diff < bestDiff || like > bestLike) {
      bestDiff = diff;
      bestLike = like;
    }
  }
  console.log(bestDiff + ' ' + bestLike);
}

solve();
