const fs = require('fs');
const data = fs.readFileSync(0, 'utf8');
let pos = 0;
const len = data.length;

function nextInt() {
  while (pos < len && data.charCodeAt(pos) <= 32) pos++;
  let val = 0;
  while (pos < len) {
    const c = data.charCodeAt(pos);
    if (c <= 32) break;
    val = val * 10 + (c - 48);
    pos++;
  }
  return val;
}

const out = [];

function solve() {
  const T = nextInt();
  for (let t = 0; t < T; t++) {
    const n = nextInt();
    const w = new Int32Array(n);
    for (let i = 0; i < n; i++) w[i] = nextInt();
    let ans = w[n - 1];
    for (let i = 0; i < n - 1; i++) {
      const diff = w[i] - w[i + 1] + 1;
      if (diff > 0) ans += diff;
    }
    out.push(ans);
  }
}

solve();
console.log(out.join('\n'));
