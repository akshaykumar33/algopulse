const fs = require('fs');
const buf = fs.readFileSync(0, 'utf-8');
let pos = 0;
const len = buf.length;

function next() {
  while (pos < len && buf.charCodeAt(pos) <= 32) pos++;
  if (pos >= len) return '';
  const start = pos;
  while (pos < len && buf.charCodeAt(pos) > 32) pos++;
  return buf.slice(start, pos);
}

function nextInt() {
  while (pos < len && buf.charCodeAt(pos) <= 32) pos++;
  let res = 0;
  while (pos < len && buf.charCodeAt(pos) > 32) {
    res = res * 10 + (buf.charCodeAt(pos) - 48);
    pos++;
  }
  return res;
}

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

const MOD = 1000000007;

function solve() {
  const T = nextInt();
  for (let tc = 0; tc < T; tc++) {
    const n = nextInt();
    const rows = new Array(n);
    for (let i = 0; i < n; i++) rows[i] = next();
    let tot = 1;
    for (let i = 0; i < n; i++) {
      let c = 0;
      const r = rows[i];
      for (let j = 0; j < n; j++) {
        if (r.charCodeAt(j) === 49) c++;
      }
      tot = (tot * c) % MOD;
    }
    const k = n >> 1;
    let bad = 1;
    for (let i = 0; i < k; i++) {
      let c = 0;
      const r1 = rows[i];
      const r2 = rows[i + k];
      for (let j = 0; j < n; j++) {
        if (r1.charCodeAt(j) === 49 && r2.charCodeAt(j) === 49) c++;
      }
      bad = (bad * c) % MOD;
    }
    print((tot - bad + MOD) % MOD);
  }
}

solve();
printAll();
