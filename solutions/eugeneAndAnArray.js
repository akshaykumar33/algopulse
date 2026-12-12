const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

const readInt = () => parseInt(input[ptr++], 10);

function solve() {
  const n = readInt();
  const last = new Map();
  last.set(0, 0);
  let pref = 0;
  let maxBad = -1;
  let ans = 0;
  for (let r = 1; r <= n; r++) {
    pref += readInt();
    if (last.has(pref)) {
      const p = last.get(pref);
      if (p > maxBad) maxBad = p;
    }
    ans += r - maxBad - 1;
    last.set(pref, r);
  }
  console.log(ans);
}

solve();
