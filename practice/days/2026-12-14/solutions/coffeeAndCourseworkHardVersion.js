const fs = require('fs');

function solve() {
  const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
  if (!tokens[0]) return;
  let ptr = 0;
  const n = parseInt(tokens[ptr++], 10);
  const m = parseInt(tokens[ptr++], 10);
  const a = new Int32Array(n);
  let sum = 0;
  for (let i = 0; i < n; i++) {
    const v = parseInt(tokens[ptr++], 10);
    a[i] = v;
    sum += v;
  }

  if (sum < m) {
    console.log(-1);
    return;
  }

  a.sort((x, y) => y - x);

  let lo = 1;
  let hi = n;
  let ans = n;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    let total = 0;
    for (let i = 0; i < n; i++) {
      const add = a[i] - Math.floor(i / mid);
      if (add <= 0) break;
      total += add;
      if (total >= m) break;
    }
    if (total >= m) {
      ans = mid;
      hi = mid - 1;
    } else {
      lo = mid + 1;
    }
  }
  console.log(ans);
}

solve();
