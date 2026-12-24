const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;

function nextInt() {
  return parseInt(data[ptr++], 10);
}

const out = [];

function solve() {
  const T = nextInt();
  for (let tc = 0; tc < T; tc++) {
    const n = nextInt();
    const s = data[ptr++];
    if ((n & (n - 1)) === 0) {
      out.push(-1);
      continue;
    }
    let ans = 0;
    for (let i = 1; i <= n; i++) {
      const ch = s.charCodeAt(i - 1) - 48;
      if ((i & (i - 1)) === 0) {
        if (ch !== 1) ans++;
      } else if ((i | (i + 1)) > n) {
        if (ch !== 0) ans++;
      }
    }
    out.push(ans);
  }
}

solve();
console.log(out.join('\n'));
