const fs = require('fs');

function solve() {
  const raw = fs.readFileSync(0, 'utf-8');
  let ptr = 0;
  const len = raw.length;
  const readInt = () => {
    while (ptr < len && raw.charCodeAt(ptr) <= 32) ptr++;
    if (ptr >= len) return 0;
    let res = 0;
    while (ptr < len) {
      const c = raw.charCodeAt(ptr);
      if (c <= 32) break;
      res = res * 10 + (c - 48);
      ptr++;
    }
    return res;
  };

  while (ptr < len && raw.charCodeAt(ptr) <= 32) ptr++;
  if (ptr >= len) return;

  const t = readInt();
  const out = [];

  for (let tc = 0; tc < t; tc++) {
    const n = readInt();
    const m = readInt();
    const k = readInt();
    const head = new Int32Array(m + 1).fill(-1);
    const next = new Int32Array(n);
    const cnt = new Int32Array(m + 1);
    for (let i = 0; i < n; i++) {
      const c = readInt();
      next[i] = head[c];
      head[c] = i;
      cnt[c]++;
    }
    const time = new Int32Array(n);
    for (let i = 0; i < n; i++) time[i] = readInt();

    let totalCosts = 0;
    for (let c = 1; c <= m; c++) {
      if (cnt[c] > 0) totalCosts += (cnt[c] + 1) >> 1;
    }

    const costs = new Float64Array(totalCosts);
    let cp = 0;
    for (let c = 1; c <= m; c++) {
      const sz = cnt[c];
      if (sz === 0) continue;
      const arr = new Int32Array(sz);
      let idx = 0;
      for (let e = head[c]; e !== -1; e = next[e]) {
        arr[idx++] = time[e];
      }
      arr.sort();
      costs[cp++] = arr[0];
      for (let i = 1; i + 1 < sz; i += 2) {
        costs[cp++] = arr[i] + arr[i + 1];
      }
    }

    costs.sort();
    let sum = 0;
    let ans = 0;
    for (let i = 0; i < totalCosts; i++) {
      if (sum + costs[i] <= k) {
        sum += costs[i];
        ans++;
      } else {
        break;
      }
    }
    out.push(ans);
  }

  console.log(out.join('\n'));
}

solve();
