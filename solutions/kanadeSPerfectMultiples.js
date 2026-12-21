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
    const k = nextInt();
    const raw = new Int32Array(n);
    for (let i = 0; i < n; i++) raw[i] = nextInt();
    raw.sort();
    const uniq = [];
    for (let i = 0; i < n; i++) {
      if (i === 0 || raw[i] !== raw[i - 1]) uniq.push(raw[i]);
    }
    const m = uniq.length;
    const idxMap = new Map();
    for (let i = 0; i < m; i++) idxMap.set(uniq[i], i);
    const covered = new Uint8Array(m);
    const res = [];
    let ok = true;

    for (let i = 0; i < m && ok; i++) {
      if (covered[i]) continue;
      const x = uniq[i];
      if (Math.floor(k / x) > m) {
        ok = false;
        break;
      }
      res.push(x);
      for (let v = x; v <= k; v += x) {
        const pos = idxMap.get(v);
        if (pos === undefined) {
          ok = false;
          break;
        }
        covered[pos] = 1;
      }
    }

    if (!ok) {
      out.push('-1');
    } else {
      out.push(String(res.length));
      out.push(res.join(' '));
    }
  }
}

solve();
process.stdout.write(out.join('\n') + '\n');
