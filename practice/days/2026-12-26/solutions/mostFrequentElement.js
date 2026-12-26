const fs = require('fs');
const data = fs.readFileSync(0, 'utf-8').trim();
const tokens = data.length ? data.split(/\s+/) : [];
let ptr = 0;
const nextInt = () => Number(tokens[ptr++]);

function solve() {
  const n = nextInt();
  const m = nextInt();
  const a = new Int32Array(n);
  for (let i = 0; i < n; i++) a[i] = nextInt();
  const left = new Int32Array(n);
  const right = new Int32Array(n);
  let i = 0;
  while (i < n) {
    let j = i;
    while (j + 1 < n && a[j + 1] === a[i]) j++;
    for (let p = i; p <= j; p++) {
      left[p] = i;
      right[p] = j;
    }
    i = j + 1;
  }
  const out = new Array(m);
  for (let q = 0; q < m; q++) {
    const L = nextInt() - 1;
    const R = nextInt() - 1;
    const k = nextInt();
    const mid = (L + R) >> 1;
    const lo = left[mid] > L ? left[mid] : L;
    const hi = right[mid] < R ? right[mid] : R;
    out[q] = hi - lo + 1 >= k ? a[mid] : -1;
  }
  console.log(out.join('\n'));
}

solve();
