const fs = require('fs');
const data = fs.readFileSync(0, 'utf8');
let idx = 0;
const len = data.length;

function nextInt() {
  while (idx < len && data.charCodeAt(idx) <= 32) idx++;
  let num = 0;
  while (idx < len) {
    const c = data.charCodeAt(idx);
    if (c <= 32) break;
    num = num * 10 + (c - 48);
    idx++;
  }
  return num;
}

function solve() {
  const n = nextInt();
  const q = nextInt();
  const a = new Int32Array(n);
  const pref = new Int32Array(n);
  let xr = 0;
  for (let i = 0; i < n; i++) {
    const v = nextInt();
    a[i] = v;
    xr ^= v;
    pref[i] = xr;
  }

  const B = 320;
  const MASK = 1023;
  const TSIZE = 1024;
  const numB = Math.ceil(n / B);
  const lazy = new Int32Array(numB);
  const gen = new Int32Array(numB);
  const hKey = new Int32Array(numB * TSIZE);
  const hVal = new Int32Array(numB * TSIZE);
  const hGen = new Int32Array(numB * TSIZE);

  function rebuild(b) {
    const l = b * B;
    const r = Math.min(n, l + B);
    const lz = lazy[b];
    if (lz !== 0) {
      for (let i = l; i < r; i++) pref[i] ^= lz;
      lazy[b] = 0;
    }
    const g = ++gen[b];
    const base = b * TSIZE;
    for (let i = l; i < r; i++) {
      const k = pref[i];
      let h = ((k * 2654435761) >>> 22) & MASK;
      while (hGen[base + h] === g && hKey[base + h] !== k) {
        h = (h + 1) & MASK;
      }
      if (hGen[base + h] !== g) {
        hGen[base + h] = g;
        hKey[base + h] = k;
        hVal[base + h] = 1;
      } else {
        hVal[base + h]++;
      }
    }
  }

  function queryBlock(b, target) {
    const g = gen[b];
    const base = b * TSIZE;
    let h = ((target * 2654435761) >>> 22) & MASK;
    while (hGen[base + h] === g) {
      if (hKey[base + h] === target) return hVal[base + h];
      h = (h + 1) & MASK;
    }
    return 0;
  }

  for (let b = 0; b < numB; b++) rebuild(b);

  const out = [];
  for (let qi = 0; qi < q; qi++) {
    const type = nextInt();
    if (type === 1) {
      const pos = nextInt() - 1;
      const x = nextInt();
      const delta = a[pos] ^ x;
      if (delta === 0) continue;
      a[pos] = x;
      const b = (pos / B) | 0;
      const r = Math.min(n, (b + 1) * B);
      for (let i = pos; i < r; i++) pref[i] ^= delta;
      rebuild(b);
      for (let b2 = b + 1; b2 < numB; b2++) lazy[b2] ^= delta;
    } else {
      const pos = nextInt() - 1;
      const k = nextInt();
      const b = (pos / B) | 0;
      let ans = 0;
      for (let b2 = 0; b2 < b; b2++) {
        ans += queryBlock(b2, k ^ lazy[b2]);
      }
      const l = b * B;
      const target = k ^ lazy[b];
      for (let i = l; i <= pos; i++) {
        if (pref[i] === target) ans++;
      }
      out.push(ans);
    }
  }
  console.log(out.join('\n'));
}

solve();
