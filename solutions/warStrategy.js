const fs = require('fs');
const buf = fs.readFileSync(0);
let ptr = 0;
const len = buf.length;

function nextInt() {
  while (ptr < len && buf[ptr] <= 32) ptr++;
  let num = 0;
  while (ptr < len && buf[ptr] > 32) {
    num = num * 10 + (buf[ptr++] - 48);
  }
  return num;
}

const out = [];

function solve() {
  const T = nextInt();
  for (let t = 0; t < T; t++) {
    const n = nextInt();
    const m = nextInt();
    const k = nextInt();
    const maxL = k - 1;
    const maxR = n - k;
    let best = 1;
    for (let l = 0; l <= maxL; l++) {
      if (l === 0) {
        const r = Math.min(maxR, Math.floor((m + 1) / 2));
        if (r + 1 > best) best = r + 1;
      } else {
        if (2 * l - 1 > m) break;
        const r1 = Math.min(maxR, l, m - 2 * l + 1);
        let r = r1;
        const cand = Math.floor((m - l + 1) / 2);
        if (cand > l) {
          const r2 = Math.min(maxR, cand);
          if (r2 > r) r = r2;
        }
        if (l + r + 1 > best) best = l + r + 1;
      }
    }
    out.push(best);
  }
}

solve();
process.stdout.write(out.join('\n') + '\n');
