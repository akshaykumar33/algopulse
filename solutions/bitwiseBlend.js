const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const T = parseInt(toks[ptr++], 10);
  const out = [];
  for (let tc = 0; tc < T; tc++) {
    const n = parseInt(toks[ptr++], 10);
    const a = new Int32Array(n);
    const odds = [];
    for (let i = 0; i < n; i++) {
      a[i] = parseInt(toks[ptr++], 10) & 1;
      if (a[i] === 1) odds.push(i);
    }
    if (odds.length === 0) {
      out.push('-1');
      continue;
    }
    let bestOps = null;
    for (let start = 0; start < 2; start++) {
      let pivot = -1;
      for (let i = 0; i < odds.length; i++) {
        if ((odds[i] & 1) !== start) {
          pivot = odds[i];
          break;
        }
      }
      if (pivot === -1) {
        if (odds.length < 2) continue;
        pivot = odds[0];
      }
      const ops = [];
      for (let i = 0; i < n; i++) {
        const want = (i & 1) ^ start;
        if (a[i] !== want) {
          if (i === pivot) {
            ops.push((i + 1) + ' ' + (odds[1] + 1));
          } else {
            ops.push((i + 1) + ' ' + (pivot + 1));
          }
        }
      }
      if (!bestOps || ops.length < bestOps.length) bestOps = ops;
    }
    if (!bestOps) {
      out.push('-1');
    } else {
      out.push('' + bestOps.length);
      for (let i = 0; i < bestOps.length; i++) out.push(bestOps[i]);
    }
  }
  console.log(out.join('\n'));
}

solve();
