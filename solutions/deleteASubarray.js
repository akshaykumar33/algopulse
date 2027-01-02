const fs = require('fs');
const data = fs.readFileSync(0, 'utf8');
let pos = 0;
const len = data.length;

function nextInt() {
  while (pos < len && data.charCodeAt(pos) <= 32) pos++;
  let sign = 1;
  if (pos < len && data.charCodeAt(pos) === 45) {
    sign = -1;
    pos++;
  }
  let val = 0;
  while (pos < len) {
    const c = data.charCodeAt(pos);
    if (c <= 32) break;
    val = val * 10 + (c - 48);
    pos++;
  }
  return val * sign;
}

const out = [];

function solve() {
  const T = nextInt();
  for (let t = 0; t < T; t++) {
    const n = nextInt();
    const a = new Int32Array(n);
    for (let i = 0; i < n; i++) a[i] = nextInt();

    let pref = 1;
    while (pref < n && a[pref] > a[pref - 1]) pref++;

    let suf = n - 1;
    while (suf > 0 && a[suf - 1] < a[suf]) suf--;

    let ans = 0;
    let p = suf;
    const maxL = Math.min(pref, n - 1);
    for (let l = 0; l <= maxL; l++) {
      if (l === 0) {
        const minR = Math.max(0, suf - 1);
        const maxR = n - 2;
        if (maxR >= minR) ans += maxR - minR + 1;
      } else {
        const leftVal = a[l - 1];
        while (p < n && (p <= l || a[p] <= leftVal)) p++;
        ans += (n - p) + 1;
      }
    }
    out.push(ans);
  }
}

solve();
console.log(out.join('\n'));
