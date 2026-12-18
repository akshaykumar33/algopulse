const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/).map(Number);
let idx = 0;

function gcd(a, b) { while (b) { const t = a % b; a = b; b = t; } return a; }

function solve() {
  const t = input[idx++];
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const a = input[idx++], b = input[idx++];
    if (a === b) { out.push(0); continue; }
    if (gcd(a, b) === 1) { out.push(1, b - a); continue; }
    let found = -1;
    for (let c = a + 1; c < b && c <= a + 3000; c++) {
      if (gcd(a, c) === 1 && gcd(c, b) === 1) { found = c; break; }
    }
    if (found !== -1) { out.push(2, (found - a) + ' ' + (b - found)); continue; }
    const len = b - a;
    const dist = new Int32Array(len + 1).fill(-1), par = new Int32Array(len + 1);
    const levels = [[0]];
    dist[0] = 0;
    for (let i = 1; i <= len; i++) {
      const c = a + i;
      for (let k = 0; k < levels.length && dist[i] === -1; k++) {
        for (const j of levels[k]) {
          if (gcd(a + j, c) === 1) { dist[i] = k + 1; par[i] = j; break; }
        }
      }
      if (dist[i] === -1) continue;
      if (dist[i] === levels.length) levels.push([]);
      levels[dist[i]].push(i);
    }
    const path = [];
    for (let i = len; i !== 0; i = par[i]) path.push(i - par[i]);
    path.reverse();
    out.push(path.length, path.join(' '));
  }
  console.log(out.join('\n'));
}

solve();
