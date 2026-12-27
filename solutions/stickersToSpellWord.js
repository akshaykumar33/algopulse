var minStickers = function(stickers, target) {
  const m = target.length;
  const charToIdx = new Int32Array(26).fill(-1);
  const tChars = [];
  for (let i = 0; i < m; i++) {
    const c = target.charCodeAt(i) - 97;
    if (charToIdx[c] === -1) {
      charToIdx[c] = tChars.length;
      tChars.push(c);
    }
  }
  const k = tChars.length;
  const raw = [];
  for (let i = 0; i < stickers.length; i++) {
    const cnt = new Int32Array(k);
    let hasAny = false;
    const w = stickers[i];
    for (let j = 0; j < w.length; j++) {
      const idx = charToIdx[w.charCodeAt(j) - 97];
      if (idx !== -1) {
        cnt[idx]++;
        hasAny = true;
      }
    }
    if (hasAny) raw.push(cnt);
  }
  const list = [];
  for (let i = 0; i < raw.length; i++) {
    let dominated = false;
    for (let j = 0; j < raw.length; j++) {
      if (i === j) continue;
      let ge = true;
      let gt = false;
      for (let c = 0; c < k; c++) {
        if (raw[j][c] < raw[i][c]) {
          ge = false;
          break;
        }
        if (raw[j][c] > raw[i][c]) gt = true;
      }
      if (ge && (gt || j < i)) {
        dominated = true;
        break;
      }
    }
    if (!dominated) list.push(raw[i]);
  }
  const byChar = Array.from({ length: k }, () => []);
  for (let i = 0; i < list.length; i++) {
    for (let c = 0; c < k; c++) {
      if (list[i][c] > 0) byChar[c].push(list[i]);
    }
  }
  const tIdx = new Int32Array(m);
  for (let i = 0; i < m; i++) tIdx[i] = charToIdx[target.charCodeAt(i) - 97];
  const total = 1 << m;
  const INF = 1e9;
  const dp = new Int32Array(total);
  dp.fill(INF);
  dp[0] = 0;
  const tmp = new Int32Array(k);
  for (let mask = 0; mask < total - 1; mask++) {
    const cur = dp[mask];
    if (cur >= INF) continue;
    let first = 0;
    while ((mask & (1 << first)) !== 0) first++;
    const cands = byChar[tIdx[first]];
    for (let s = 0; s < cands.length; s++) {
      const cnt = cands[s];
      for (let c = 0; c < k; c++) tmp[c] = cnt[c];
      let nmask = mask;
      for (let b = first; b < m; b++) {
        if ((nmask & (1 << b)) === 0) {
          const ci = tIdx[b];
          if (tmp[ci] > 0) {
            tmp[ci]--;
            nmask |= 1 << b;
          }
        }
      }
      if (cur + 1 < dp[nmask]) dp[nmask] = cur + 1;
    }
  }
  return dp[total - 1] >= INF ? -1 : dp[total - 1];
};

if (require.main === module) {
  const testCases = [
    { input: [['with', 'example', 'science'], 'thehat'], expected: 3 },
    { input: [['notice', 'possible'], 'basicbasic'], expected: -1 }
  ];
  let passed = 0;
  testCases.forEach((tc, idx) => {
    const actual = minStickers(...tc.input);
    const ok = JSON.stringify(actual) === JSON.stringify(tc.expected);
    if (ok) passed++;
    console.log(`${ok ? '[PASS]' : '[FAIL]'} #${idx + 1}: expected ${tc.expected}, got ${actual}`);
  });
  console.log(`${passed}/${testCases.length} passed`);
}

module.exports = minStickers;
