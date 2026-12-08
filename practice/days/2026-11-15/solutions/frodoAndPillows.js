const fs = require('fs');

function side(len, peak) {
  if (peak <= 0n) return len;
  if (peak >= len) return (len * (2n * peak - len + 1n)) / 2n;
  return (peak * (peak + 1n)) / 2n + (len - peak);
}

function solve() {
  const input = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
  if (input.length === 1 && input[0] === '') return;
  const n = BigInt(input[0]);
  const m = BigInt(input[1]);
  const k = BigInt(input[2]);
  let lo = 1n;
  let hi = m;
  let ans = 1n;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1n;
    const need = mid + side(k - 1n, mid - 1n) + side(n - k, mid - 1n);
    if (need <= m) {
      ans = mid;
      lo = mid + 1n;
    } else {
      hi = mid - 1n;
    }
  }
  console.log(ans.toString());
}

solve();
