const fs = require('fs');
const buf = fs.readFileSync(0);
let pos = 0;
function skip() { while (buf[pos] <= 32) pos++; }
function nextInt() {
  skip();
  let v = 0;
  while (pos < buf.length && buf[pos] > 32) v = v * 10 + buf[pos++] - 48;
  return v;
}
function nextChar() { skip(); return buf[pos++]; }

function solve() {
  const T = nextInt();
  const out = [];
  for (let tc = 0; tc < T; tc++) {
    const k = nextInt();
    const c = new Int32Array(k), l = new Float64Array(k), pre = new Float64Array(k + 1);
    for (let i = 0; i < k; i++) {
      c[i] = nextChar(); l[i] = nextInt(); pre[i + 1] = pre[i] + l[i];
    }
    let big = 0n;
    let ans = 0;
    for (let i = 0; i < k; i++) {
      if (l[i] < 9e7) ans += l[i] * (l[i] + 1) / 2;
      else big += BigInt(l[i]) * BigInt(l[i] + 1) / 2n;
    }
    const d = new Int32Array(k);
    let lo = 0, hi = -1;
    for (let i = 0; i < k; i++) {
      let r = i > hi ? 0 : Math.min(d[lo + hi - i], hi - i);
      while (i - r - 1 >= 0 && i + r + 1 < k && c[i - r - 1] === c[i + r + 1] && l[i - r - 1] === l[i + r + 1]) r++;
      d[i] = r;
      if (i + r > hi) { lo = i - r; hi = i + r; }
      ans += pre[i + r + 1] - pre[i + 1];
      if (i - r - 1 >= 0 && i + r + 1 < k && c[i - r - 1] === c[i + r + 1]) ans += Math.min(l[i - r - 1], l[i + r + 1]);
      if (ans > 1e15) { big += BigInt(ans); ans = 0; }
    }
    out.push((big + BigInt(ans)).toString());
  }
  console.log(out.join('\n'));
}

solve();
