var palindromePairs = function(words) {
  const n = words.length;
  const MOD1 = 1000000007;
  const MOD2 = 1000000009;
  const B1 = 131;
  const B2 = 137;
  const map = new Map();
  let emptyIdx = -1;
  let maxLen = 0;

  for (let i = 0; i < n; i++) {
    const w = words[i];
    const m = w.length;
    if (m === 0) {
      emptyIdx = i;
      continue;
    }
    if (m > maxLen) maxLen = m;
    let h1 = 0;
    let h2 = 0;
    for (let j = 0; j < m; j++) {
      const c = w.charCodeAt(j) - 96;
      h1 = (h1 * B1 + c) % MOD1;
      h2 = (h2 * B2 + c) % MOD2;
    }
    const key = h1 * 1000000009 + h2;
    let bucket = map.get(key);
    if (bucket === undefined) {
      map.set(key, i);
    } else if (typeof bucket === 'number') {
      map.set(key, [bucket, i]);
    } else {
      bucket.push(i);
    }
  }

  const isPalin = (w, l, r) => {
    while (l < r) {
      if (w.charCodeAt(l) !== w.charCodeAt(r)) return false;
      l++;
      r--;
    }
    return true;
  };

  const matchRev = (w, l, r, candidateIdx) => {
    const target = words[candidateIdx];
    const len = r - l + 1;
    if (target.length !== len) return false;
    for (let k = 0; k < len; k++) {
      if (w.charCodeAt(r - k) !== target.charCodeAt(k)) return false;
    }
    return true;
  };

  const findMatch = (w, l, r, h1, h2, skipIdx) => {
    const key = h1 * 1000000009 + h2;
    const bucket = map.get(key);
    if (bucket === undefined) return -1;
    if (typeof bucket === 'number') {
      if (bucket !== skipIdx && matchRev(w, l, r, bucket)) return bucket;
      return -1;
    }
    for (let i = 0; i < bucket.length; i++) {
      const idx = bucket[i];
      if (idx !== skipIdx && matchRev(w, l, r, idx)) return idx;
    }
    return -1;
  };

  const res = [];
  const sufH1 = new Int32Array(maxLen + 1);
  const sufH2 = new Int32Array(maxLen + 1);

  for (let i = 0; i < n; i++) {
    const w = words[i];
    const m = w.length;
    if (m === 0) continue;

    if (emptyIdx !== -1 && isPalin(w, 0, m - 1)) {
      res.push([emptyIdx, i]);
      res.push([i, emptyIdx]);
    }

    sufH1[m] = 0;
    sufH2[m] = 0;
    for (let j = m - 1; j >= 0; j--) {
      const c = w.charCodeAt(j) - 96;
      sufH1[j] = (sufH1[j + 1] * B1 + c) % MOD1;
      sufH2[j] = (sufH2[j + 1] * B2 + c) % MOD2;
    }

    for (let k = 0; k < m; k++) {
      if (k === 0 || isPalin(w, 0, k - 1)) {
        const j = findMatch(w, k, m - 1, sufH1[k], sufH2[k], i);
        if (j !== -1) res.push([j, i]);
      }
    }

    let prefH1 = 0;
    let prefH2 = 0;
    let p1 = 1;
    let p2 = 1;
    for (let k = 1; k < m; k++) {
      const c = w.charCodeAt(k - 1) - 96;
      prefH1 = (prefH1 + c * p1) % MOD1;
      prefH2 = (prefH2 + c * p2) % MOD2;
      p1 = (p1 * B1) % MOD1;
      p2 = (p2 * B2) % MOD2;
      if (isPalin(w, k, m - 1)) {
        const j = findMatch(w, 0, k - 1, prefH1, prefH2, i);
        if (j !== -1) res.push([i, j]);
      }
    }
  }

  return res;
};
