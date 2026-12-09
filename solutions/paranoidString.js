const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  const t = +data[ptr++];
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const n = +data[ptr++];
    const s = data[ptr++];
    let ans = n;
    for (let i = 1; i < n; i++) {
      if (s[i] !== s[i - 1]) ans += i;
    }
    out.push(ans);
  }
  console.log(out.join('\n'));
}

solve();
