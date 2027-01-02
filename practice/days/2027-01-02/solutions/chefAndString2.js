const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let idx = 0;

const nextInt = () => parseInt(input[idx++], 10);
const nextStr = () => input[idx++];

const MOD = 1000000007;

function mulMod(a, b) {
  const bHi = b >>> 15;
  const bLo = b & 32767;
  const pHi = (a * bHi) % MOD;
  return (pHi * 32768 + a * bLo) % MOD;
}

function modPow(base, exp) {
  let res = 1;
  let b = base;
  let e = exp;
  while (e > 0) {
    if (e & 1) res = mulMod(res, b);
    b = mulMod(b, b);
    e >>= 1;
  }
  return res;
}

const MAXN = 5005;
const fact = new Float64Array(MAXN);
const invFact = new Float64Array(MAXN);
fact[0] = 1;
for (let i = 1; i < MAXN; i++) fact[i] = mulMod(fact[i - 1], i);
invFact[MAXN - 1] = modPow(fact[MAXN - 1], MOD - 2);
for (let i = MAXN - 2; i >= 0; i--) invFact[i] = mulMod(invFact[i + 1], i + 1);

function solve() {
  const T = nextInt();
  const out = [];
  for (let t = 0; t < T; t++) {
    const n = nextInt();
    const q = nextInt();
    const s = nextStr();

    const maxSt = 2 * n + 2;
    const len = new Int32Array(maxSt);
    const link = new Int32Array(maxSt);
    const occ = new Int32Array(maxSt);
    const next = new Int32Array(maxSt * 26);
    next.fill(-1);

    let sz = 1;
    let last = 0;
    link[0] = -1;

    for (let i = 0; i < n; i++) {
      const c = s.charCodeAt(i) - 97;
      const cur = sz++;
      len[cur] = len[last] + 1;
      occ[cur] = 1;
      let p = last;
      while (p !== -1 && next[p * 26 + c] === -1) {
        next[p * 26 + c] = cur;
        p = link[p];
      }
      if (p === -1) {
        link[cur] = 0;
      } else {
        const qSt = next[p * 26 + c];
        if (len[p] + 1 === len[qSt]) {
          link[cur] = qSt;
        } else {
          const clone = sz++;
          len[clone] = len[p] + 1;
          link[clone] = link[qSt];
          const baseClone = clone * 26;
          const baseQ = qSt * 26;
          for (let ch = 0; ch < 26; ch++) next[baseClone + ch] = next[baseQ + ch];
          while (p !== -1 && next[p * 26 + c] === qSt) {
            next[p * 26 + c] = clone;
            p = link[p];
          }
          link[qSt] = clone;
          link[cur] = clone;
        }
      }
      last = cur;
    }

    const cntLen = new Int32Array(n + 1);
    for (let i = 0; i < sz; i++) cntLen[len[i]]++;
    for (let i = 1; i <= n; i++) cntLen[i] += cntLen[i - 1];
    const order = new Int32Array(sz);
    for (let i = sz - 1; i >= 0; i--) order[--cntLen[len[i]]] = i;

    for (let i = sz - 1; i >= 1; i--) {
      const v = order[i];
      occ[link[v]] += occ[v];
    }

    const freq = new Float64Array(n + 1);
    for (let i = 1; i < sz; i++) {
      freq[occ[i]] += len[i] - len[link[i]];
    }

    const ans = new Float64Array(n + 1);
    for (let c = 1; c <= n; c++) {
      const fc = freq[c];
      if (fc === 0) continue;
      const w = mulMod(fc % MOD, fact[c]);
      for (let k = 1; k <= c; k++) {
        let v = ans[k] + mulMod(w, invFact[c - k]);
        if (v >= MOD) v -= MOD;
        ans[k] = v;
      }
    }
    for (let k = 1; k <= n; k++) {
      ans[k] = mulMod(ans[k], invFact[k]);
    }

    for (let i = 0; i < q; i++) {
      const k = nextInt();
      out.push(k > n ? 0 : ans[k]);
    }
  }
  console.log(out.join('\n'));
}

solve();
