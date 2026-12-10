const fs = require('fs');

const data = fs.readFileSync(0, 'utf-8');
let pos = 0;
const len = data.length;

function nextInt() {
  while (pos < len && data.charCodeAt(pos) <= 32) pos++;
  let res = 0;
  while (pos < len) {
    const c = data.charCodeAt(pos);
    if (c <= 32) break;
    res = res * 10 + (c - 48);
    pos++;
  }
  return res;
}

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

const MOD = 998244353;

function solve() {
  const t = nextInt();
  for (let tc = 0; tc < t; tc++) {
    const n = nextInt();
    const arr = new Int32Array(n + 1);
    for (let i = 1; i <= n; i++) arr[i] = nextInt();

    const dp = new Int32Array(n + 1);
    const smax = new Int32Array(n + 1);
    const pmax = new Int32Array(n + 1);
    dp[0] = 1;

    function cdq(lo, hi) {
      if (lo === hi) {
        if (arr[lo] === 1) {
          let v = dp[lo] + dp[lo - 1];
          if (v >= MOD) v -= MOD;
          dp[lo] = v;
        }
        return;
      }
      const mid = (lo + hi) >> 1;
      cdq(lo, mid);

      let mx = 0;
      for (let i = mid; i >= lo; i--) {
        if (arr[i] > mx) mx = arr[i];
        smax[i] = mx;
      }
      mx = 0;
      for (let i = mid + 1; i <= hi; i++) {
        if (arr[i] > mx) mx = arr[i];
        pmax[i] = mx;
      }

      for (let l = lo; l <= mid; l++) {
        const m = smax[l];
        const r = l + m - 1;
        if (r > mid && r <= hi && pmax[r] <= m) {
          let v = dp[r] + dp[l - 1];
          if (v >= MOD) v -= MOD;
          dp[r] = v;
        }
      }

      for (let r = mid + 1; r <= hi; r++) {
        const m = pmax[r];
        const l = r + 1 - m;
        if (l >= lo && l <= mid && smax[l] < m) {
          let v = dp[r] + dp[l - 1];
          if (v >= MOD) v -= MOD;
          dp[r] = v;
        }
      }

      cdq(mid + 1, hi);
    }

    cdq(1, n);
    print(dp[n]);
  }
}

solve();
printAll();
