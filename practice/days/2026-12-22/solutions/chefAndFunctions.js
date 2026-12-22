const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let inputIndex = 0;

const readInt = () => parseInt(input[inputIndex++], 10);
const readBigInt = () => BigInt(input[inputIndex++]);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

const MOD = 1000000007;
const MAX_X = 1000000000000000000n;

function buildTables() {
  const tbl = new Array(60);
  for (let i = 4; i < 60; i++) {
    const arr = [0n, 1n];
    let b = 2n;
    while (true) {
      let p = 1n;
      for (let k = 0; k < i; k++) p *= b;
      if (p > MAX_X) break;
      arr.push(p);
      b++;
    }
    tbl[i] = arr;
  }
  return tbl;
}

const TABLES = buildTables();

function isqrt(x) {
  let r = BigInt(Math.floor(Math.sqrt(Number(x))));
  while ((r + 1n) * (r + 1n) <= x) r++;
  while (r * r > x) r--;
  return r;
}

function icbrt(x) {
  let r = BigInt(Math.floor(Math.cbrt(Number(x))));
  while ((r + 1n) * (r + 1n) * (r + 1n) <= x) r++;
  while (r * r * r > x) r--;
  return r;
}

function iroot(x, i) {
  const arr = TABLES[i];
  const len = arr.length;
  let lo = 1;
  let hi = len - 1;
  while (lo < hi) {
    const mid = (lo + hi + 1) >> 1;
    if (arr[mid] <= x) lo = mid;
    else hi = mid - 1;
  }
  return lo;
}

function solve() {
  if (input.length === 0 || input[0] === '') return;
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const q = readInt();
    const a = new Int32Array(n + 1);
    for (let i = 1; i <= n; i++) {
      let v = readInt() % MOD;
      if (v < 0) v += MOD;
      a[i] = v;
    }

    const suff = new Int32Array(n + 2);
    for (let i = n; i >= 1; i--) {
      let s = suff[i + 1] + a[i];
      if (s >= MOD) s -= MOD;
      suff[i] = s;
    }

    const lim = n < 59 ? n : 59;
    const ans = new Array(q);
    for (let qi = 0; qi < q; qi++) {
      const x = readBigInt();
      if (x === 1n) {
        ans[qi] = suff[1];
        continue;
      }

      let total = Number(((x % 1000000007n) * BigInt(a[1])) % 1000000007n);
      let done = false;

      if (n >= 2) {
        const r2 = isqrt(x);
        if (r2 === 1n) {
          total += suff[2];
          if (total >= MOD) total -= MOD;
          done = true;
        } else {
          total += Number((r2 * BigInt(a[2])) % 1000000007n);
          if (total >= MOD) total -= MOD;
        }
      }

      if (!done && n >= 3) {
        const r3 = icbrt(x);
        if (r3 === 1n) {
          total += suff[3];
          if (total >= MOD) total -= MOD;
          done = true;
        } else {
          total += Number((r3 * BigInt(a[3])) % 1000000007n);
          if (total >= MOD) total -= MOD;
        }
      }

      if (!done) {
        let i = 4;
        for (; i <= lim; i++) {
          const ri = iroot(x, i);
          if (ri === 1) {
            total += suff[i];
            if (total >= MOD) total -= MOD;
            done = true;
            break;
          }
          total += Number((BigInt(ri) * BigInt(a[i])) % 1000000007n);
          if (total >= MOD) total -= MOD;
        }
        if (!done && i <= n) {
          total += suff[i];
          if (total >= MOD) total -= MOD;
        }
      }

      ans[qi] = total;
    }
    print(ans.join(' '));
  }
}

solve();
printAll();
