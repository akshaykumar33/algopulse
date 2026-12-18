const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/).map(Number);
let idx = 0;

const T = (x) => x * (x + 1) / 2;
function cost(a, b, c, d) {
  let r = T(a) + T(b) + T(c) + T(d);
  if (b % 2 === 0) r += (a + 1) * (c + 1);
  if (c % 2 === 0) r += (b + 1) * (d + 1);
  if (b % 2 === 1 && c % 2 === 1) r += (a + 1) * (d + 1);
  return r;
}

function best3(n) {
  const L = n - 3;
  let bv = Infinity, bp = null;
  const tryp = (a, b, c) => {
    const d = L - a - b - c;
    if (a < 0 || b < 0 || c < 0 || d < 0) return;
    const v = cost(a, b, c, d);
    if (v < bv) { bv = v; bp = [a, b, c, d]; }
  };
  if (n <= 40) {
    for (let a = 0; a <= L; a++) for (let b = 0; a + b <= L; b++) for (let c = 0; a + b + c <= L; c++) tryp(a, b, c);
  } else {
    const m = Math.floor(L / 3);
    for (let a = 0; a <= 3; a++) for (let b = m - 6; b <= m + 6; b++) for (let c = m - 6; c <= m + 6; c++) tryp(a, b, c);
  }
  return [bv, bp];
}

function solve() {
  const t = input[idx++];
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const n = input[idx++];
    let bv = T(n), s = '0'.repeat(n);
    for (let a = 0; a < n; a++) {
      const v = T(a) + T(n - 1 - a);
      if (v < bv) { bv = v; s = '0'.repeat(a) + '1' + '0'.repeat(n - 1 - a); }
    }
    if (n >= 2) {
      for (let a = 0; a <= n - 2; a++) {
        const rest = n - 2 - a;
        for (const b of [0, 1, rest >> 1, (rest >> 1) - 1, (rest >> 1) + 1, rest - 1, rest]) {
          if (b < 0 || b > rest) continue;
          const c = rest - b;
          const v = T(a) + T(b) + T(c) + (b % 2 === 0 ? (a + 1) * (c + 1) : 0);
          if (v < bv) { bv = v; s = '0'.repeat(a) + '1' + '0'.repeat(b) + '1' + '0'.repeat(c); }
        }
      }
    }
    if (n >= 3) {
      const [v, p] = best3(n);
      if (v < bv) { bv = v; s = '0'.repeat(p[0]) + '1' + '0'.repeat(p[1]) + '1' + '0'.repeat(p[2]) + '1' + '0'.repeat(p[3]); }
    }
    out.push(s);
  }
  console.log(out.join('\n'));
}

solve();
