const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const n = parseInt(toks[ptr++], 10);
  const x = parseInt(toks[ptr++], 10);
  const front = new Int32Array(n + 1);
  const back = new Int32Array(n + 1);
  for (let i = 1; i <= n; i++) {
    front[i] = parseInt(toks[ptr++], 10);
    if (front[i] > 0) back[front[i]] = i;
  }
  let xPos = 0;
  const otherLens = [];
  for (let i = 1; i <= n; i++) {
    if (front[i] !== 0) continue;
    let cur = i;
    let len = 0;
    let hasX = false;
    while (cur !== 0) {
      len++;
      if (cur === x) {
        hasX = true;
        xPos = len;
      }
      cur = back[cur];
    }
    if (!hasX) otherLens.push(len);
  }
  const dp = new Uint8Array(n + 1);
  dp[0] = 1;
  for (let idx = 0; idx < otherLens.length; idx++) {
    const w = otherLens[idx];
    for (let s = n; s >= w; s--) {
      if (dp[s - w]) dp[s] = 1;
    }
  }
  const out = [];
  for (let s = 0; s <= n; s++) {
    if (dp[s]) out.push(s + xPos);
  }
  console.log(out.join('\n'));
}

solve();
