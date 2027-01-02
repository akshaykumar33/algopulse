const fs = require('fs');
const data = fs.readFileSync(0, 'utf8');
let pos = 0;
const len = data.length;

function nextFloat() {
  while (pos < len && data.charCodeAt(pos) <= 32) pos++;
  let val = 0;
  while (pos < len) {
    const c = data.charCodeAt(pos);
    if (c <= 32 || c === 46) break;
    val = val * 10 + (c - 48);
    pos++;
  }
  if (pos < len && data.charCodeAt(pos) === 46) {
    pos++;
    let div = 0.1;
    while (pos < len) {
      const c = data.charCodeAt(pos);
      if (c <= 32) break;
      val += (c - 48) * div;
      div *= 0.1;
      pos++;
    }
  }
  return val;
}

const out = [];
const HALF_PI = Math.PI * 0.5;

function solve() {
  const T = Math.round(nextFloat());
  for (let t = 0; t < T; t++) {
    const b = nextFloat();
    const c = nextFloat();
    let lo = 1e-12;
    let hi = HALF_PI;
    for (let i = 0; i < 55; i++) {
      const mid = (lo + hi) * 0.5;
      const num = (2 * mid + b) * Math.sin(mid) - (mid * mid + b * mid + c) * Math.cos(mid);
      if (num < 0) lo = mid;
      else hi = mid;
    }
    const x = (lo + hi) * 0.5;
    const ans = (x * x + b * x + c) / Math.sin(x);
    out.push(ans.toFixed(10));
  }
}

solve();
console.log(out.join('\n'));
