const fs = require('fs');

function solve() {
  const raw = fs.readFileSync(0, 'utf-8');
  let ptr = 0;
  const len = raw.length;
  function nextInt() {
    while (ptr < len && raw.charCodeAt(ptr) <= 32) ptr++;
    let val = 0;
    while (ptr < len) {
      const c = raw.charCodeAt(ptr);
      if (c <= 32) break;
      val = val * 10 + (c - 48);
      ptr++;
    }
    return val;
  }

  const n = nextInt();
  const a = new Int32Array(n);
  const dp = new Map();
  let bestLen = 0;
  let bestVal = 0;
  let bestIdx = 0;
  for (let i = 0; i < n; i++) {
    const v = nextInt();
    a[i] = v;
    const cand = (dp.get(v - 1) || 0) + 1;
    const prev = dp.get(v) || 0;
    if (cand > prev) dp.set(v, cand);
    if (cand > bestLen) {
      bestLen = cand;
      bestVal = v;
      bestIdx = i;
    }
  }

  const idx = new Int32Array(bestLen);
  let pos = bestLen - 1;
  let cur = bestVal;
  for (let i = bestIdx; i >= 0 && pos >= 0; i--) {
    if (a[i] === cur) {
      idx[pos--] = i + 1;
      cur--;
    }
  }

  console.log(bestLen + '\n' + idx.join(' '));
}

solve();
