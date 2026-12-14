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

  const MOD = 1000000007;
  const mul = (a, b) => {
    const ah = a >>> 15;
    const al = a & 32767;
    return (((ah * b) % MOD) * 32768 + al * b) % MOD;
  };
  const modPow = (a, e) => {
    let r = 1;
    let x = a % MOD;
    while (e > 0) {
      if (e & 1) r = mul(r, x);
      x = mul(x, x);
      e >>>= 1;
    }
    return r;
  };

  const MAXN = 200005;
  const fact = new Int32Array(MAXN);
  const invFact = new Int32Array(MAXN);
  fact[0] = 1;
  for (let i = 1; i < MAXN; i++) fact[i] = mul(fact[i - 1], i);
  invFact[MAXN - 1] = modPow(fact[MAXN - 1], MOD - 2);
  for (let i = MAXN - 2; i >= 0; i--) invFact[i] = mul(invFact[i + 1], i + 1);

  const t = readInt();
  const out = [];

  for (let tc = 0; tc < t; tc++) {
    const n = readInt();
    const m = readInt();
    const dsu = new Int32Array(n);
    const sz = new Int32Array(n).fill(1);
    for (let i = 0; i < n; i++) dsu[i] = i;

    const find = (x) => {
      while (dsu[x] !== x) {
        dsu[x] = dsu[dsu[x]];
        x = dsu[x];
      }
      return x;
    };

    for (let i = 0; i < m; i++) {
      const ru = find(readInt() - 1);
      const rv = find(readInt() - 1);
      if (ru !== rv) {
        if (sz[ru] < sz[rv]) {
          dsu[ru] = rv;
          sz[rv] += sz[ru];
        } else {
          dsu[rv] = ru;
          sz[ru] += sz[rv];
        }
      }
    }

    const a = new Int32Array(n);
    for (let i = 0; i < n; i++) a[i] = readInt();

    const head = new Int32Array(n).fill(-1);
    const next = new Int32Array(n);
    for (let i = 0; i < n; i++) {
      const r = find(i);
      next[i] = head[r];
      head[r] = i;
    }

    let ans = fact[n];
    for (let r = 0; r < n; r++) {
      if (head[r] === -1) continue;
      const csz = sz[r];
      ans = mul(ans, invFact[csz]);
      if (csz > 1) {
        const vals = new Int32Array(csz);
        let vp = 0;
        for (let v = head[r]; v !== -1; v = next[v]) {
          vals[vp++] = a[v];
        }
        vals.sort();
        let run = 1;
        for (let i = 1; i < csz; i++) {
          if (vals[i] === vals[i - 1]) {
            run++;
          } else {
            if (run > 1) ans = mul(ans, fact[run]);
            run = 1;
          }
        }
        if (run > 1) ans = mul(ans, fact[run]);
      }
    }
    out.push(ans);
  }

  console.log(out.join('\n'));
}

solve();
