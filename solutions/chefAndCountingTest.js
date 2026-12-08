const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const T = parseInt(toks[ptr++], 10);
  const out = [];
  for (let t = 0; t < T; t++) {
    const s = toks[ptr++];
    const chs = [];
    const lens = [];
    for (let i = 0; i < s.length; i++) {
      if (chs.length === 0 || chs[chs.length - 1] !== s[i]) {
        chs.push(s[i]);
        lens.push(1);
      } else {
        lens[lens.length - 1]++;
      }
    }
    let ans = 0;
    for (let i = 0; i < lens.length; i++) {
      ans += (lens[i] * (lens[i] - 1)) / 2;
      if (i > 0 && i + 1 < chs.length && chs[i - 1] === chs[i + 1]) ans++;
    }
    out.push(ans);
  }
  console.log(out.join('\n'));
}

solve();
