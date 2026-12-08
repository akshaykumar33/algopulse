const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const T = parseInt(toks[ptr++], 10);
  const out = [];
  for (let t = 0; t < T; t++) {
    const n = parseInt(toks[ptr++], 10);
    const m = parseInt(toks[ptr++], 10);
    const grid = new Array(n);
    for (let i = 0; i < n; i++) grid[i] = toks[ptr++];
    const total = n * m;
    const esc = new Uint8Array(total);
    const q = new Int32Array(total);
    let head = 0;
    let tail = 0;
    for (let r = 0; r < n; r++) {
      for (let c = 0; c < m; c++) {
        const ch = grid[r][c];
        let isOut = false;
        if (ch === 'U' && r === 0) isOut = true;
        else if (ch === 'D' && r === n - 1) isOut = true;
        else if (ch === 'L' && c === 0) isOut = true;
        else if (ch === 'R' && c === m - 1) isOut = true;
        if (isOut) {
          const id = r * m + c;
          esc[id] = 1;
          q[tail++] = id;
        }
      }
    }
    while (head < tail) {
      const id = q[head++];
      const r = Math.floor(id / m);
      const c = id % m;
      if (r > 0 && grid[r - 1][c] === 'D' && !esc[id - m]) {
        esc[id - m] = 1;
        q[tail++] = id - m;
      }
      if (r + 1 < n && grid[r + 1][c] === 'U' && !esc[id + m]) {
        esc[id + m] = 1;
        q[tail++] = id + m;
      }
      if (c > 0 && grid[r][c - 1] === 'R' && !esc[id - 1]) {
        esc[id - 1] = 1;
        q[tail++] = id - 1;
      }
      if (c + 1 < m && grid[r][c + 1] === 'L' && !esc[id + 1]) {
        esc[id + 1] = 1;
        q[tail++] = id + 1;
      }
    }
    let ans = 0;
    for (let r = 0; r < n; r++) {
      for (let c = 0; c < m; c++) {
        const id = r * m + c;
        if (esc[id]) continue;
        if (grid[r][c] !== '?') {
          ans++;
          continue;
        }
        let trap = false;
        if (r > 0 && !esc[id - m]) trap = true;
        if (r + 1 < n && !esc[id + m]) trap = true;
        if (c > 0 && !esc[id - 1]) trap = true;
        if (c + 1 < m && !esc[id + 1]) trap = true;
        if (trap) ans++;
      }
    }
    out.push(ans);
  }
  console.log(out.join('\n'));
}

solve();
