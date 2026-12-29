const fs = require('fs');
const data = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

const readInt = () => parseInt(data[ptr++], 10);
const readStr = () => data[ptr++];

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  if (data.length === 0 || data[0] === '') return;
  const T = readInt();
  for (let tc = 0; tc < T; tc++) {
    const n = readInt();
    const k = readInt();
    const q = readInt();
    const s = readStr();

    const far = new Int32Array(n + 1);
    const pref = new Float64Array(n + 1);
    let r = 0;
    let c0 = 0;
    let c1 = 0;
    for (let l = 1; l <= n; l++) {
      while (r < n) {
        const ch = s.charCodeAt(r);
        if (ch === 48) {
          if (c0 === k) break;
          c0++;
        } else {
          if (c1 === k) break;
          c1++;
        }
        r++;
      }
      far[l] = r;
      pref[l] = pref[l - 1] + r;
      if (s.charCodeAt(l - 1) === 48) c0--;
      else c1--;
    }

    for (let i = 0; i < q; i++) {
      const L = readInt();
      const R = readInt();
      let lo = L;
      let hi = R + 1;
      while (lo < hi) {
        const mid = (lo + hi) >> 1;
        if (far[mid] <= R) lo = mid + 1;
        else hi = mid;
      }
      const p = lo - 1;
      let ans = 0;
      if (p >= L) {
        const cnt1 = p - L + 1;
        ans += (pref[p] - pref[L - 1]) - (L + p) * cnt1 / 2 + cnt1;
      }
      const cnt2 = R - p;
      if (cnt2 > 0) {
        ans += cnt2 * (cnt2 + 1) / 2;
      }
      print(ans);
    }
  }
}

solve();
printAll();
