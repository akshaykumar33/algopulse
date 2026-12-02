const fs = require('fs');
const raw = fs.readFileSync(0, 'utf-8').trim();
const tokens = raw ? raw.split(/\s+/) : [];
let idx = 0;

const readToken = () => tokens[idx++];
const readInt = () => parseInt(tokens[idx++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => {
  if (output.length > 0) console.log(output.join('\n'));
};

function solve() {
  if (tokens.length === 0) return;
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const a = new Int32Array(n);
    const pref = new Int32Array(n + 1);
    for (let i = 0; i < n; i++) {
      const v = readInt();
      a[i] = v;
      pref[i + 1] = pref[i] ^ v;
    }
    const s = readToken();
    let x0 = 0;
    let x1 = 0;
    for (let i = 0; i < n; i++) {
      if (s[i] === '0') x0 ^= a[i];
      else x1 ^= a[i];
    }
    const q = readInt();
    const res = [];
    for (let qi = 0; qi < q; qi++) {
      const tp = readInt();
      if (tp === 1) {
        const l = readInt();
        const r = readInt();
        const seg = pref[r] ^ pref[l - 1];
        x0 ^= seg;
        x1 ^= seg;
      } else {
        const g = readInt();
        res.push(g === 0 ? x0 : x1);
      }
    }
    if (res.length > 0) print(res.join(' '));
  }
}

solve();
printAll();
