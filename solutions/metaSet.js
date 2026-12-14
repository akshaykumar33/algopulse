const fs = require('fs');

function solve() {
  const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
  if (!tokens[0]) return;
  let ptr = 0;
  const n = parseInt(tokens[ptr++], 10);
  const k = parseInt(tokens[ptr++], 10);

  const cards = new Uint8Array(n * k);
  const idxMap = new Map();

  for (let i = 0; i < n; i++) {
    let code = 0;
    const base = i * k;
    for (let d = 0; d < k; d++) {
      const val = parseInt(tokens[ptr++], 10);
      cards[base + d] = val;
      code = code * 3 + val;
    }
    idxMap.set(code, i);
  }

  const cnt = new Int32Array(n);
  for (let i = 0; i < n; i++) {
    const bi = i * k;
    for (let j = i + 1; j < n; j++) {
      const bj = j * k;
      let code = 0;
      for (let d = 0; d < k; d++) {
        const s = cards[bi + d] + cards[bj + d];
        const c = s === 0 ? 0 : s === 3 ? 0 : 3 - s > 0 ? 3 - s : 6 - s;
        code = code * 3 + c;
      }
      const m = idxMap.get(code);
      if (m !== undefined && m > j) {
        cnt[i]++;
        cnt[j]++;
        cnt[m]++;
      }
    }
  }

  let ans = 0;
  for (let i = 0; i < n; i++) {
    const c = cnt[i];
    if (c >= 2) ans += (c * (c - 1)) / 2;
  }
  console.log(ans);
}

solve();
