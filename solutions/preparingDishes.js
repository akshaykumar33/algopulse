const fs = require('fs');
const data = fs.readFileSync(0, 'utf-8').trim();
const tokens = data.length ? data.split(/\s+/) : [];
let ptr = 0;
const nextInt = () => Number(tokens[ptr++]);

const out = [];
const print = (v) => out.push(v);

function can(a, b, n, lim) {
  let tot = 0;
  let dp = 1n;
  const mask = (1n << BigInt(lim + 1)) - 1n;
  for (let i = 0; i < n; i++) {
    if (a[i] > lim) {
      const bi = b[i];
      if (bi > lim) return false;
      tot += bi;
      if (tot > 2 * lim) return false;
      dp = (dp | (dp << BigInt(bi))) & mask;
    }
  }
  const need = tot - lim;
  if (need <= 0) return true;
  const shifted = dp >> BigInt(need);
  return shifted !== 0n;
}

function solve() {
  const T = nextInt();
  for (let t = 0; t < T; t++) {
    const n = nextInt();
    const a = new Int32Array(n);
    const b = new Int32Array(n);
    let maxA = 0;
    for (let i = 0; i < n; i++) {
      a[i] = nextInt();
      b[i] = nextInt();
      if (a[i] > maxA) maxA = a[i];
    }
    let lo = 1;
    let hi = maxA;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (can(a, b, n, mid)) hi = mid;
      else lo = mid + 1;
    }
    print(lo);
  }
}

solve();
console.log(out.join('\n'));
