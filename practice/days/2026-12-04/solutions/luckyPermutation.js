const fs = require('fs');

function solve() {
  const s = fs.readFileSync(0, 'utf-8').trim();
  if (!s) return;
  const n = parseInt(s, 10);
  if (n % 4 === 2 || n % 4 === 3) {
    console.log(-1);
    return;
  }
  const p = new Int32Array(n + 1);
  if (n % 4 === 1) {
    const mid = (n + 1) >> 1;
    p[mid] = mid;
  }
  const pairs = Math.floor(n / 4);
  for (let t = 0; t < pairs; t++) {
    const i = 2 * t + 1;
    p[i] = i + 1;
    p[i + 1] = n + 1 - i;
    p[n + 1 - i] = n - i;
    p[n - i] = i;
  }
  const out = [];
  for (let i = 1; i <= n; i++) out.push(p[i]);
  console.log(out.join(' '));
}

solve();
