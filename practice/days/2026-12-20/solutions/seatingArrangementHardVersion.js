const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  const T = Number(data[ptr++]);
  const out = [];
  for (let t = 0; t < T; t++) {
    const n = Number(data[ptr++]);
    const x = Number(data[ptr++]);
    const s = Number(data[ptr++]);
    const u = data[ptr++];
    if (s === 1) {
      let cnt = 0;
      for (let i = 0; i < n; i++) {
        if (u.charCodeAt(i) !== 69) cnt++;
      }
      out.push(cnt < x ? cnt : x);
      continue;
    }
    let empty = x;
    let free = 0;
    let openable = 0;
    let ans = 0;
    for (let i = 0; i < n; i++) {
      const ch = u.charCodeAt(i);
      if (ch === 73) {
        if (empty > 0) {
          empty--;
          free += s - 1;
          ans++;
        }
      } else if (ch === 69) {
        if (free > 0) {
          free--;
          ans++;
        } else if (openable > 0 && empty > 0) {
          openable--;
          empty--;
          free += s - 1;
          ans++;
        }
      } else {
        if (free > 0) {
          free--;
          openable++;
          ans++;
        } else if (empty > 0) {
          empty--;
          free += s - 1;
          ans++;
        }
      }
    }
    out.push(ans);
  }
  console.log(out.join('\n'));
}

solve();
