const fs = require('fs');
const data = fs.readFileSync(0, 'utf8');
let idx = 0;
const len = data.length;

function nextToken() {
  while (idx < len && data.charCodeAt(idx) <= 32) idx++;
  const start = idx;
  while (idx < len && data.charCodeAt(idx) > 32) idx++;
  return data.slice(start, idx);
}

function modPow(base, exp, mod) {
  let res = 1n;
  let b = base % mod;
  let e = exp;
  while (e > 0n) {
    if (e & 1n) res = (res * b) % mod;
    b = (b * b) % mod;
    e >>= 1n;
  }
  return res;
}

const out = [];

function solve() {
  const T = parseInt(nextToken(), 10);
  for (let tc = 0; tc < T; tc++) {
    const M = BigInt(nextToken());
    const expr = nextToken();
    if (M === 1n) {
      out.push('0');
      continue;
    }
    let ans = 1n;
    let p = 0;
    const n = expr.length;
    while (p < n) {
      let star = expr.indexOf('*', p);
      const xStr = expr.slice(p, star);
      p = star + 2;
      let nextStar = expr.indexOf('*', p);
      if (nextStar === -1) nextStar = n;
      const yStr = expr.slice(p, nextStar);
      p = nextStar + 1;
      const x = BigInt(xStr) % M;
      const y = BigInt(yStr);
      ans = (ans * modPow(x, y, M)) % M;
      if (ans === 0n) break;
    }
    out.push(ans.toString());
  }
}

solve();
console.log(out.join('\n'));
