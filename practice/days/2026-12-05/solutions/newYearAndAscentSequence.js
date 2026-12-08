const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const n = parseInt(toks[ptr++], 10);
  const mins = [];
  const prefMax = new Int32Array(1000002);
  for (let i = 0; i < n; i++) {
    const l = parseInt(toks[ptr++], 10);
    let hasAsc = false;
    let first = -1;
    let prev = 1e9;
    for (let j = 0; j < l; j++) {
      const v = parseInt(toks[ptr++], 10);
      if (j === 0) first = v;
      if (v > prev) hasAsc = true;
      prev = v;
    }
    if (!hasAsc) {
      mins.push(prev);
      prefMax[first]++;
    }
  }
  for (let v = 1; v <= 1000000; v++) prefMax[v] += prefMax[v - 1];
  let bad = 0;
  for (let i = 0; i < mins.length; i++) bad += prefMax[mins[i]];
  console.log(n * n - bad);
}

solve();
