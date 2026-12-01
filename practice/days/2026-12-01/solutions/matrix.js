const fs = require('fs');

function solve() {
  const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
  if (!input || input.length < 2) return;
  const a = parseInt(input[0], 10);
  const s = input[1];
  const n = s.length;

  const digits = new Int32Array(n);
  for (let i = 0; i < n; i++) {
    digits[i] = s.charCodeAt(i) - 48;
  }

  const MAX_SUM = n * 9;
  const cnt = new Int32Array(MAX_SUM + 1);

  for (let i = 0; i < n; i++) {
    let sum = 0;
    for (let j = i; j < n; j++) {
      sum += digits[j];
      cnt[sum]++;
    }
  }

  const total = (n * (n + 1)) / 2;
  let ans = 0;

  if (a === 0) {
    const zero = cnt[0];
    ans = zero * (2 * total - zero);
    console.log(ans);
    return;
  }

  for (let d = 1; d <= MAX_SUM; d++) {
    if (a % d === 0) {
      const other = a / d;
      if (other <= MAX_SUM) {
        ans += cnt[d] * cnt[other];
      }
    }
  }

  console.log(ans);
}

solve();
