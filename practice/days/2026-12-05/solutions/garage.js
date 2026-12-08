const fs = require('fs');

function solve() {
  const s = fs.readFileSync(0, 'utf-8').trim();
  if (!s) return;
  const n = parseInt(s, 10);
  if (n === 1) {
    console.log(3);
    return;
  }
  let lo = 5;
  let hi = 2 * n + 10;
  let ans = hi;
  while (lo <= hi) {
    const mid = Math.floor((lo + hi) / 2);
    const cnt = Math.floor((mid + 1) / 2) + Math.floor(mid / 4) - 2;
    if (cnt >= n) {
      ans = mid;
      hi = mid - 1;
    } else {
      lo = mid + 1;
    }
  }
  console.log(ans);
}

solve();
