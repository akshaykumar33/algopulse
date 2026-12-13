const fs = require('fs');
const raw = fs.readFileSync(0, 'utf-8').trim();
const tokens = raw ? raw.split(/\s+/) : [];
let ptr = 0;

function solve() {
  if (ptr >= tokens.length) return;
  const n = parseInt(tokens[ptr++], 10);
  const m = parseInt(tokens[ptr++], 10);
  const owner = new Int32Array(n + 1);
  const offers = new Array(m);
  for (let i = 0; i < m; i++) {
    const k = parseInt(tokens[ptr++], 10);
    const arr = new Int32Array(k);
    const bit = 1 << i;
    for (let j = 0; j < k; j++) {
      const s = parseInt(tokens[ptr++], 10);
      arr[j] = s;
      if (s <= n) owner[s] |= bit;
    }
    offers[i] = arr;
  }
  const adj = new Int32Array(m);
  for (let i = 0; i < m; i++) {
    const arr = offers[i];
    let mask = 0;
    for (let j = 0; j < arr.length; j++) {
      const s = arr[j];
      if (s <= n) mask |= owner[s];
    }
    adj[i] = mask & ~(1 << i);
  }
  const full = 1 << m;
  const dp = new Uint8Array(full);
  for (let mask = 1; mask < full; mask++) {
    const lsb = mask & -mask;
    const bit = 31 - Math.clz32(lsb);
    const without = mask ^ lsb;
    const a = dp[without];
    const b = 1 + dp[without & ~adj[bit]];
    dp[mask] = b > a ? b : a;
  }
  console.log(dp[full - 1]);
}

solve();
