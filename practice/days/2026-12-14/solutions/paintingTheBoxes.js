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
    const w = readInt();

    let p = 1;
    while (p < n) p <<= 1;

    const size = p << 1;
    const lCol = new Int32Array(size);
    const rCol = new Int32Array(size);
    const pref = new Int32Array(size);
    const suff = new Int32Array(size);
    const segLen = new Int32Array(size);
    const ways = new Int32Array(size);

    for (let i = 0; i < n; i++) {
      const col = readInt();
      const idx = p + i;
      lCol[idx] = col;
      rCol[idx] = col;
      pref[idx] = 1;
      suff[idx] = 1;
      ways[idx] = w === 1 ? 1 : 0;
    }
    for (let i = p; i < size; i++) segLen[i] = 1;

    const pull = (node) => {
      const left = node << 1;
      const right = left | 1;
      lCol[node] = lCol[left];
      rCol[node] = rCol[right];
      let ans = ways[left] + ways[right];
      let pr = pref[left];
      let sf = suff[right];
      if (rCol[left] !== 0 && rCol[left] === lCol[right]) {
        const a = suff[left];
        const b = pref[right];
        const m1 = a + b - w + 1;
        if (m1 > 0) ans += m1;
        const m2 = a - w + 1;
        if (m2 > 0) ans -= m2;
        const m3 = b - w + 1;
        if (m3 > 0) ans -= m3;
        if (pr === segLen[left]) pr += b;
        if (sf === segLen[right]) sf += a;
      }
      ways[node] = ans;
      pref[node] = pr;
      suff[node] = sf;
    };

    for (let node = p - 1; node >= 1; node--) {
      segLen[node] = segLen[node << 1] << 1;
      pull(node);
    }

    const q = readInt();
    for (let i = 0; i < q; i++) {
      const pos = readInt();
      const col = readInt();
      let node = p + pos - 1;
      lCol[node] = col;
      rCol[node] = col;
      for (node >>= 1; node >= 1; node >>= 1) {
        pull(node);
      }
      out.push(ways[1]);
    }
  }

  console.log(out.join('\n'));
}

solve();
