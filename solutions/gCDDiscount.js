const fs = require('fs');
const raw = fs.readFileSync(0, 'utf-8').trim();
const tokens = raw ? raw.split(/\s+/) : [];
let ptr = 0;

function readInt() {
  return parseInt(tokens[ptr++], 10);
}

function gcd(x, y) {
  while (y !== 0) {
    const t = x % y;
    x = y;
    y = t;
  }
  return x;
}

const output = [];

function solve() {
  if (ptr >= tokens.length) return;
  const t = readInt();
  for (let tc = 0; tc < t; tc++) {
    const n = readInt();
    const a = new Int32Array(n);
    const b = new Int32Array(n);
    for (let i = 0; i < n; i++) a[i] = readInt();
    for (let i = 0; i < n; i++) b[i] = readInt();
    const pref = new Int32Array(n);
    const suff = new Int32Array(n);
    pref[0] = a[0];
    for (let i = 1; i < n; i++) pref[i] = gcd(pref[i - 1], a[i]);
    suff[n - 1] = a[n - 1];
    for (let i = n - 2; i >= 0; i--) suff[i] = gcd(suff[i + 1], a[i]);
    let ans = pref[n - 1];
    for (let i = 0; i < n; i++) {
      let g = b[i];
      if (i > 0) g = gcd(g, pref[i - 1]);
      if (i + 1 < n) g = gcd(g, suff[i + 1]);
      if (g > ans) ans = g;
    }
    output.push(ans);
  }
}

solve();
console.log(output.join('\n'));
