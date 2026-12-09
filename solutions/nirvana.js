const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  const s = data[ptr++];
  const len = s.length;
  let ans = 1;
  for (let i = 0; i < len; i++) ans *= +s[i];
  if (len > 1) {
    let p9 = 1;
    for (let i = 0; i < len - 1; i++) p9 *= 9;
    if (p9 > ans) ans = p9;
  }
  let pref = 1;
  for (let i = 0; i < len; i++) {
    const d = +s[i];
    if (d > 1) {
      let cur = pref * (d - 1);
      for (let j = i + 1; j < len; j++) cur *= 9;
      if (cur > ans) ans = cur;
    }
    pref *= d;
    if (pref === 0) break;
  }
  console.log(ans);
}

solve();
