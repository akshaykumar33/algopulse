const fs = require('fs');
const data = fs.readFileSync(0, 'utf8');
let pos = 0;
const len = data.length;

function nextInt() {
  while (pos < len && data.charCodeAt(pos) <= 32) pos++;
  let val = 0;
  while (pos < len) {
    const c = data.charCodeAt(pos);
    if (c <= 32) break;
    val = val * 10 + (c - 48);
    pos++;
  }
  return val;
}

const out = [];

function solve() {
  const MAX = 100000;
  const moves = [1, 4, 27, 256, 3125, 46656];
  const g = new Uint8Array(MAX + 1);
  for (let i = 1; i <= MAX; i++) {
    let mask = 0;
    for (let j = 0; j < 6; j++) {
      const m = moves[j];
      if (m > i) break;
      mask |= 1 << g[i - m];
    }
    let mex = 0;
    while ((mask & (1 << mex)) !== 0) mex++;
    g[i] = mex;
  }

  const T = nextInt();
  for (let t = 0; t < T; t++) {
    const n = nextInt();
    let xr = 0;
    for (let i = 0; i < n; i++) xr ^= g[nextInt()];
    out.push(xr !== 0 ? 'Little Chef' : 'Head Chef');
  }
}

solve();
console.log(out.join('\n'));
