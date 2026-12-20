const fs = require('fs');
const input = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;

const MAX = 30;
const dp = Array.from({ length: MAX + 1 }, () => Array(MAX + 1).fill(0n));
dp[0][0] = 1n;
for (let sum = 1; sum <= MAX; sum++) {
  for (let b = 0; b <= sum; b++) {
    const s = sum - b;
    let ways = 0n;
    if (s > 0) ways += dp[s - 1][b];
    for (let j = 1; j <= b; j++) {
      ways += dp[s + j - 1][b - j];
    }
    dp[s][b] = ways;
  }
}

const out = [];
const T = Number(input[ptr++]);

for (let t = 0; t < T; t++) {
  const n = Number(input[ptr++]);
  const m = Number(input[ptr++]);
  const used = new Uint8Array(n + 1);
  let mx = 0;
  let minUnused = 1;
  let ok = true;

  for (let i = 0; i < m; i++) {
    const x = Number(input[ptr++]);
    if (!ok) continue;
    if (x > mx) {
      mx = x;
      used[x] = 1;
      while (minUnused <= n && used[minUnused]) minUnused++;
    } else if (x === minUnused) {
      used[x] = 1;
      while (minUnused <= n && used[minUnused]) minUnused++;
    } else {
      ok = false;
    }
  }

  if (!ok) {
    out.push('0');
    continue;
  }

  let s = 0;
  let b = 0;
  for (let v = 1; v <= n; v++) {
    if (!used[v]) {
      if (v < mx) s++;
      else b++;
    }
  }
  out.push(dp[s][b].toString());
}

console.log(out.join('\n'));
