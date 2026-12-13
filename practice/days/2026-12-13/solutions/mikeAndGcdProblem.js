const fs = require('fs');

function gcd(a, b) {
  while (b !== 0) {
    const t = a % b;
    a = b;
    b = t;
  }
  return a;
}

function solve() {
  const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
  if (!tokens.length || !tokens[0]) return;
  let ptr = 0;
  const n = parseInt(tokens[ptr++], 10);
  const a = new Int32Array(n);
  let g = 0;
  for (let i = 0; i < n; i++) {
    const v = parseInt(tokens[ptr++], 10);
    a[i] = v;
    g = gcd(g, v);
  }
  if (g > 1) {
    console.log('YES\n0');
    return;
  }
  let ans = 0;
  let run = 0;
  for (let i = 0; i < n; i++) {
    if (a[i] & 1) {
      run++;
    } else {
      ans += (run >> 1) + 2 * (run & 1);
      run = 0;
    }
  }
  ans += (run >> 1) + 2 * (run & 1);
  console.log('YES\n' + ans);
}

solve();
