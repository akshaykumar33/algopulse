const fs = require('fs');
const data = fs.readFileSync(0, 'utf8');
let pos = 0;
const len = data.length;

function nextInt() {
  while (pos < len && data.charCodeAt(pos) <= 32) pos++;
  let val = 0;
  while (pos < len) {
    const c = data.charCodeAt(pos);
    if (c <= 32) break;
    val = val * 10 + (c - 48);
    pos++;
  }
  return val;
}

const MOD = 1000000007;

function mulMod(a, b) {
  const aHi = a >>> 16;
  const aLo = a & 65535;
  const t = (aHi * b) % MOD;
  return (t * 65536 + aLo * b) % MOD;
}

function mulPoly(p, q, k) {
  const res = new Float64Array(k + 1);
  for (let i = 0; i <= k; i++) {
    const pi = p[i];
    if (pi === 0) continue;
    for (let j = 0; i + j <= k; j++) {
      res[i + j] = (res[i + j] + mulMod(pi, q[j])) % MOD;
    }
  }
  return res;
}

function powPoly(base, exp, k) {
  let res = new Float64Array(k + 1);
  res[0] = 1;
  let b = base;
  let e = exp;
  while (e > 0) {
    if (e & 1) res = mulPoly(res, b, k);
    e = Math.floor(e / 2);
    if (e > 0) b = mulPoly(b, b, k);
  }
  return res;
}

const out = [];

function solve() {
  const T = nextInt();
  let seen = new Int32Array(1000001);
  let seq = new Int32Array(1000005);
  let stamp = 0;

  for (let t = 0; t < T; t++) {
    const n = nextInt();
    const k = nextInt();
    const a = nextInt();
    const b = nextInt();
    const c = nextInt();
    const m = nextInt();

    stamp++;
    let x = a;
    let total = 0;
    let cycStart = -1;
    let cycLen = 0;

    while (total < n) {
      if (seen[x] === stamp) {
        for (let i = 0; i < total; i++) {
          if (seq[i] === x) {
            cycStart = i;
            break;
          }
        }
        cycLen = total - cycStart;
        break;
      }
      seen[x] = stamp;
      seq[total++] = x;
      x = (b * x + c) % m;
    }

    const poly = new Float64Array(k + 1);
    poly[0] = 1;

    if (cycStart === -1) {
      for (let i = 0; i < total; i++) {
        const v = seq[i];
        if (v === 0) continue;
        for (let j = k; j >= 1; j--) {
          poly[j] = (poly[j] + poly[j - 1] * v) % MOD;
        }
      }
      out.push(poly[k]);
      continue;
    }

    for (let i = 0; i < cycStart; i++) {
      const v = seq[i];
      if (v === 0) continue;
      for (let j = k; j >= 1; j--) {
        poly[j] = (poly[j] + poly[j - 1] * v) % MOD;
      }
    }

    const remTotal = n - cycStart;
    const full = Math.floor(remTotal / cycLen);
    const rem = remTotal % cycLen;

    const cycPoly = new Float64Array(k + 1);
    cycPoly[0] = 1;
    for (let i = cycStart; i < total; i++) {
      const v = seq[i];
      if (v === 0) continue;
      for (let j = k; j >= 1; j--) {
        cycPoly[j] = (cycPoly[j] + cycPoly[j - 1] * v) % MOD;
      }
    }

    const powered = powPoly(cycPoly, full, k);
    let ansPoly = mulPoly(poly, powered, k);

    for (let i = 0; i < rem; i++) {
      const v = seq[cycStart + i];
      if (v === 0) continue;
      for (let j = k; j >= 1; j--) {
        ansPoly[j] = (ansPoly[j] + ansPoly[j - 1] * v) % MOD;
      }
    }

    out.push(ansPoly[k]);
  }
}

solve();
console.log(out.join('\n'));
