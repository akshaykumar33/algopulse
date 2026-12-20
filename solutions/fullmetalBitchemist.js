const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  const T = Number(data[ptr++]);
  const out = [];
  for (let t = 0; t < T; t++) {
    const n = Number(data[ptr++]);
    const s = data[ptr++];
    let ans = (n * (n + 1)) / 2;
    let c0 = 1;
    let c1 = 0;
    let c2 = 0;
    let pref = 0;
    let altLen = 0;
    for (let i = 0; i < n; i++) {
      const ch = s.charCodeAt(i);
      pref = (pref + (ch === 48 ? 1 : 2)) % 3;
      if (pref === 0) {
        ans -= c0;
        c0++;
      } else if (pref === 1) {
        ans -= c1;
        c1++;
      } else {
        ans -= c2;
        c2++;
      }
      if (i > 0 && ch !== s.charCodeAt(i - 1)) altLen++;
      else altLen = 1;
      ans -= (altLen - 1) >> 1;
    }
    out.push(ans);
  }
  console.log(out.join('\n'));
}

solve();
