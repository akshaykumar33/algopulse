const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const T = parseInt(toks[ptr++], 10);
  const out = [];
  for (let t = 0; t < T; t++) {
    const m = parseInt(toks[ptr++], 10);
    const top = new Int32Array(m);
    const bot = new Int32Array(m);
    let topSum = 0;
    for (let i = 0; i < m; i++) {
      top[i] = parseInt(toks[ptr++], 10);
      topSum += top[i];
    }
    for (let i = 0; i < m; i++) bot[i] = parseInt(toks[ptr++], 10);
    let botSum = 0;
    let ans = 2e9;
    for (let c = 0; c < m; c++) {
      topSum -= top[c];
      const bob = topSum > botSum ? topSum : botSum;
      if (bob < ans) ans = bob;
      botSum += bot[c];
    }
    out.push(ans);
  }
  console.log(out.join('\n'));
}

solve();
