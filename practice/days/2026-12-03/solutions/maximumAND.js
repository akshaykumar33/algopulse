const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const T = parseInt(toks[ptr++], 10);
  const out = [];
  for (let tc = 0; tc < T; tc++) {
    const n = parseInt(toks[ptr++], 10);
    const k = parseInt(toks[ptr++], 10);
    const cnt = new Int32Array(30);
    for (let i = 0; i < n; i++) {
      const v = parseInt(toks[ptr++], 10);
      for (let b = 0; b < 30; b++) {
        if ((v >> b) & 1) cnt[b]++;
      }
    }
    const order = [];
    for (let b = 0; b < 30; b++) {
      order.push({ b, w: BigInt(cnt[b]) * (1n << BigInt(b)) });
    }
    order.sort((x, y) => {
      if (x.w !== y.w) return y.w > x.w ? 1 : -1;
      return x.b - y.b;
    });
    let ans = 0;
    for (let i = 0; i < k; i++) ans |= 1 << order[i].b;
    out.push(ans);
  }
  console.log(out.join('\n'));
}

solve();
