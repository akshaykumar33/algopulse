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

function powMod(base, exp) {
  let res = 1;
  let b = base % MOD;
  let e = exp;
  while (e > 0) {
    if (e & 1) res = mulMod(res, b);
    b = mulMod(b, b);
    e >>>= 1;
  }
  return res;
}

const out = [];

function solve() {
  const n = nextInt();
  const f = new Float64Array(n + 1);
  const lf = new Float64Array(n + 1);
  for (let i = 1; i <= n; i++) {
    const v = nextInt();
    f[i] = v;
    lf[i] = Math.log10(v);
  }

  const B = Math.min(n, 316);
  const prod = new Float64Array(B + 1);
  const lsum = new Float64Array(B + 1);
  for (let r = 1; r <= B; r++) {
    let p = 1;
    let s = 0;
    for (let i = 1 + r; i <= n; i += r) {
      p = mulMod(p, f[i]);
      s += lf[i];
    }
    prod[r] = p;
    lsum[r] = s;
  }

  const Q = nextInt();
  for (let q = 0; q < Q; q++) {
    const type = nextInt();
    if (type === 1) {
      const p = nextInt();
      const nf = nextInt();
      const oldf = f[p];
      if (oldf === nf) continue;
      const oldl = lf[p];
      const newl = Math.log10(nf);
      f[p] = nf;
      lf[p] = newl;
      if (p > 1) {
        const d = p - 1;
        const factor = mulMod(powMod(oldf, MOD - 2), nf);
        const dl = newl - oldl;
        const lim = Math.min(B, Math.floor(Math.sqrt(d)));
        for (let i = 1; i <= lim; i++) {
          if (d % i === 0) {
            prod[i] = mulMod(prod[i], factor);
            lsum[i] += dl;
            const j = d / i;
            if (j !== i && j <= B) {
              prod[j] = mulMod(prod[j], factor);
              lsum[j] += dl;
            }
          }
        }
      }
    } else {
      const r = nextInt();
      let p = f[1];
      let s = lf[1];
      if (r <= B) {
        p = mulMod(p, prod[r]);
        s += lsum[r];
      } else {
        for (let i = 1 + r; i <= n; i += r) {
          p = mulMod(p, f[i]);
          s += lf[i];
        }
      }
      const frac = s - Math.floor(s);
      let d = Math.floor(Math.pow(10, frac) + 1e-9);
      if (d > 9) d = 1;
      if (d < 1) d = 1;
      out.push(d + ' ' + p);
    }
  }
}

solve();
console.log(out.join('\n'));
