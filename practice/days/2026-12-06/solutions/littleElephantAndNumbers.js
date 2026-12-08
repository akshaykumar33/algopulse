const fs = require('fs');

function digitMask(n) {
  let mask = 0;
  while (n > 0) {
    mask |= 1 << (n % 10);
    n = Math.floor(n / 10);
  }
  return mask;
}

function solve() {
  const s = fs.readFileSync(0, 'utf-8').trim();
  if (!s) return;
  const x = parseInt(s, 10);
  const mx = digitMask(x);
  let ans = 0;
  for (let d = 1; d * d <= x; d++) {
    if (x % d === 0) {
      if ((digitMask(d) & mx) !== 0) ans++;
      if (d * d !== x && (digitMask(x / d) & mx) !== 0) ans++;
    }
  }
  console.log(ans);
}

solve();
