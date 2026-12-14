const fs = require('fs');

function solve() {
  const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
  if (!tokens[0]) return;
  let ptr = 0;
  const n = parseInt(tokens[ptr++], 10);
  const a = new Int32Array(n + 1);
  for (let i = 1; i <= n; i++) a[i] = parseInt(tokens[ptr++], 10);

  if (n < 3 || n % 2 === 0) {
    console.log(-1);
    return;
  }

  let ans = 0;
  for (let x = (n - 1) >> 1; x >= 2; x--) {
    const c = Math.max(0, a[2 * x], a[2 * x + 1]);
    if (c > 0) {
      ans += c;
      a[x] -= c;
    }
  }
  ans += Math.max(0, a[1], a[2], a[3]);
  console.log(ans);
}

solve();
