const fs = require('fs');
const buf = fs.readFileSync(0, 'utf-8');
let ptr = 0;
const len = buf.length;

function nextToken() {
  while (ptr < len && buf.charCodeAt(ptr) <= 32) ptr++;
  const start = ptr;
  while (ptr < len && buf.charCodeAt(ptr) > 32) ptr++;
  return buf.slice(start, ptr);
}

function nextInt() {
  while (ptr < len && buf.charCodeAt(ptr) <= 32) ptr++;
  let res = 0;
  while (ptr < len) {
    const c = buf.charCodeAt(ptr);
    if (c < 48 || c > 57) break;
    res = res * 10 + (c - 48);
    ptr++;
  }
  return res;
}

const MOD = 998244353;
const MAXN = 200005;
const pow2 = new Int32Array(MAXN);
pow2[0] = 1;
for (let i = 1; i < MAXN; i++) {
  pow2[i] = (pow2[i - 1] * 2) % MOD;
}

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = nextInt();
  for (let t = 0; t < T; t++) {
    const n = nextInt();
    const k = nextInt();
    const mStr = nextToken();
    const yStr = nextToken();

    const fixed = new Int8Array(n);
    const isDep = new Uint8Array(n);
    const diff = new Uint8Array(n);
    let totalFree = 0;
    let ok = true;

    for (let r = 0; r < k && ok; r++) {
      let l = 0;
      for (let p = r; p < n; p += k) l++;

      if (l % 2 === 0) {
        let val = 0;
        let idx = r + k;
        for (let step = 1; step < l; step += 2) {
          val ^= yStr.charCodeAt(idx - k) - 48;
          fixed[idx] = val;
          idx += 2 * k;
        }
        val = 0;
        idx = r + (l - 2) * k;
        for (let step = l - 2; step >= 0; step -= 2) {
          val ^= yStr.charCodeAt(idx + k) - 48;
          fixed[idx] = val;
          idx -= 2 * k;
        }
      } else {
        let val = 0;
        for (let step = 1; step < l; step += 2) {
          const idx = r + step * k;
          val ^= yStr.charCodeAt(idx - k) - 48;
          fixed[idx] = val;
        }
        const lastY = yStr.charCodeAt(r + (l - 1) * k) - 48;
        if ((val ^ lastY) !== 0) {
          ok = false;
          break;
        }
        totalFree++;
        isDep[r] = 1;
        diff[r] = 0;
        let c = 0;
        for (let step = 2; step < l; step += 2) {
          const idx = r + step * k;
          c ^= yStr.charCodeAt(idx - k) - 48;
          isDep[idx] = 1;
          diff[idx] = c;
        }
      }
    }

    if (!ok) {
      print(0);
      continue;
    }

    const rootVal = new Int8Array(k);
    let remFree = totalFree;
    let ans = 0;
    let tight = true;

    for (let i = 0; i < n; i++) {
      const mi = mStr.charCodeAt(i) - 48;
      if (isDep[i] === 0) {
        const xi = fixed[i];
        if (xi < mi) {
          ans = (ans + pow2[remFree]) % MOD;
          tight = false;
          break;
        }
        if (xi > mi) {
          tight = false;
          break;
        }
      } else {
        const r = i % k;
        if (i < k) {
          remFree--;
          if (mi === 1) {
            ans = (ans + pow2[remFree]) % MOD;
            rootVal[r] = 1;
          } else {
            rootVal[r] = 0;
          }
        } else {
          const xi = rootVal[r] ^ diff[i];
          if (xi < mi) {
            ans = (ans + pow2[remFree]) % MOD;
            tight = false;
            break;
          }
          if (xi > mi) {
            tight = false;
            break;
          }
        }
      }
    }

    if (tight) ans = (ans + 1) % MOD;
    print(ans);
  }
}

solve();
printAll();
