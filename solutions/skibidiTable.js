const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function getVal(n, r, c) {
  let ans = 1n;
  for (let k = n - 1; k >= 0; k--) {
    const half = 1n << BigInt(k);
    const blk = half * half;
    const rb = r >= half;
    const cb = c >= half;
    if (rb && cb) { ans += blk; r -= half; c -= half; }
    else if (rb && !cb) { ans += 2n * blk; r -= half; }
    else if (!rb && cb) { ans += 3n * blk; c -= half; }
  }
  return ans.toString();
}

function getPos(n, d) {
  let rem = d - 1n;
  let r = 0n;
  let c = 0n;
  for (let k = n - 1; k >= 0; k--) {
    const half = 1n << BigInt(k);
    const blk = half * half;
    const q = rem / blk;
    rem %= blk;
    if (q === 1n) { r += half; c += half; }
    else if (q === 2n) { r += half; }
    else if (q === 3n) { c += half; }
  }
  return (r + 1n).toString() + ' ' + (c + 1n).toString();
}

function solve() {
  if (!toks[0]) return;
  const T = parseInt(toks[ptr++], 10);
  const out = [];
  for (let t = 0; t < T; t++) {
    const n = parseInt(toks[ptr++], 10);
    const q = parseInt(toks[ptr++], 10);
    for (let i = 0; i < q; i++) {
      const op = toks[ptr++];
      if (op === '->') {
        const x = BigInt(toks[ptr++]) - 1n;
        const y = BigInt(toks[ptr++]) - 1n;
        out.push(getVal(n, x, y));
      } else {
        const d = BigInt(toks[ptr++]);
        out.push(getPos(n, d));
      }
    }
  }
  console.log(out.join('\n'));
}

solve();
