const fs = require('fs');
const raw = fs.readFileSync(0, 'utf-8').trim();
const tokens = raw ? raw.split(/\s+/) : [];
let ptr = 0;

function readInt() {
  return parseInt(tokens[ptr++], 10);
}

const output = [];

function solve() {
  if (ptr >= tokens.length) return;
  const t = readInt();
  for (let tc = 0; tc < t; tc++) {
    const n = readInt();
    const s = tokens[ptr++];
    const first = s[0];
    const last = s[n - 1];
    let l = 0;
    while (l < n && s[l] === first) l++;
    if (l === n) {
      output.push(n);
      continue;
    }
    let r = n - 1;
    while (r >= 0 && s[r] === last) r--;
    if (first === last) {
      output.push(l + (n - 1 - r));
    } else if (l > r) {
      output.push(n);
    } else {
      output.push(l + 1 + (n - 1 - r));
    }
  }
}

solve();
console.log(output.join('\n'));
