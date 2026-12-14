const fs = require('fs');
const raw = fs.readFileSync(0, 'utf-8').trim();
const tokens = raw ? raw.split(/\s+/) : [];
let ptr = 0;

function solve() {
  if (ptr >= tokens.length) return;
  const b1 = parseInt(tokens[ptr++], 10);
  const q = parseInt(tokens[ptr++], 10);
  const l = parseInt(tokens[ptr++], 10);
  const m = parseInt(tokens[ptr++], 10);
  const bad = new Set();
  for (let i = 0; i < m; i++) {
    bad.add(parseInt(tokens[ptr++], 10));
  }
  if (Math.abs(b1) > l) {
    console.log(0);
    return;
  }
  if (b1 === 0) {
    console.log(bad.has(0) ? 0 : 'inf');
    return;
  }
  if (q === 0) {
    if (bad.has(0)) {
      console.log(bad.has(b1) ? 0 : 1);
    } else {
      console.log('inf');
    }
    return;
  }
  if (q === 1) {
    console.log(bad.has(b1) ? 0 : 'inf');
    return;
  }
  if (q === -1) {
    console.log(bad.has(b1) && bad.has(-b1) ? 0 : 'inf');
    return;
  }
  let cur = BigInt(b1);
  const qb = BigInt(q);
  const lb = BigInt(l);
  let ans = 0;
  while (cur >= -lb && cur <= lb) {
    if (!bad.has(Number(cur))) ans++;
    cur *= qb;
  }
  console.log(ans);
}

solve();
