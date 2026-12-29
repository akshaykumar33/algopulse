const fs = require('fs');
const data = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

const readInt = () => parseInt(data[ptr++], 10);
const readStr = () => data[ptr++];

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

const LIMIT = 1e12;

function charVal(ch) {
  const code = ch.charCodeAt(0);
  if (code >= 48 && code <= 57) return code - 48;
  return code - 55;
}

function parseInBase(s, base) {
  let val = 0;
  for (let i = 0; i < s.length; i++) {
    const d = charVal(s[i]);
    if (d >= base) return -1;
    val = val * base + d;
    if (val > LIMIT) return -1;
  }
  return val;
}

function solve() {
  if (data.length === 0 || data[0] === '') return;
  const T = readInt();
  for (let tc = 0; tc < T; tc++) {
    const n = readInt();
    const counts = new Map();
    for (let i = 0; i < n; i++) {
      const b = readInt();
      const s = readStr();
      const seen = new Set();
      if (b !== -1) {
        const v = parseInBase(s, b);
        if (v !== -1) seen.add(v);
      } else {
        let minB = 2;
        for (let j = 0; j < s.length; j++) {
          const d = charVal(s[j]) + 1;
          if (d > minB) minB = d;
        }
        for (let base = minB; base <= 36; base++) {
          const v = parseInBase(s, base);
          if (v !== -1) seen.add(v);
        }
      }
      for (const v of seen) {
        counts.set(v, (counts.get(v) || 0) + 1);
      }
    }

    let ans = -1;
    for (const [v, cnt] of counts.entries()) {
      if (cnt === n) {
        if (ans === -1 || v < ans) ans = v;
      }
    }
    print(ans);
  }
}

solve();
printAll();
