const fs = require('fs');
const buf = fs.readFileSync(0, 'utf-8');
let ptr = 0;
const len = buf.length;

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

function gcd(a, b) {
  while (b !== 0) {
    const t = a % b;
    a = b;
    b = t;
  }
  return a;
}

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = nextInt();
  for (let t = 0; t < T; t++) {
    const n = nextInt();
    const k = nextInt();
    const a = new Int32Array(n);
    for (let i = 0; i < n; i++) a[i] = nextInt();

    const dead = new Uint8Array(n);
    for (let i = 0; i < n; i++) {
      if (a[i] === 1) {
        dead[i] = 1;
        continue;
      }
      for (let j = i + 1; j < n; j++) {
        if (a[j] > 1 && gcd(a[i], a[j]) > 1) {
          dead[i] = 1;
          dead[j] = 1;
        }
      }
    }

    let ldead = 1;
    const p = [];
    for (let i = 0; i < n; i++) {
      if (a[i] === 1) continue;
      if (dead[i]) {
        if (ldead <= k) {
          const g = gcd(ldead, a[i]);
          const nxt = (ldead / g) * a[i];
          ldead = nxt > k ? k + 1 : nxt;
        }
      } else {
        p.push(a[i]);
      }
    }

    if (ldead > k || p.length > 8) {
      print('Bob');
      continue;
    }

    const m = p.length;
    const total = 1 << m;
    const dp = new Uint8Array(total);
    for (let mask = 1; mask < total; mask++) {
      for (let i = 0; i < m; i++) {
        if ((mask & (1 << i)) === 0) continue;
        if (dp[mask ^ (1 << i)] !== 0) continue;
        let l = ldead;
        for (let j = 0; j < m; j++) {
          if (j !== i && (mask & (1 << j)) !== 0) {
            l *= p[j];
            if (l > k) {
              l = k + 1;
              break;
            }
          }
        }
        if (l <= k) {
          dp[mask] = 1;
          break;
        }
      }
    }

    print(dp[total - 1] ? 'Alice' : 'Bob');
  }
}

solve();
printAll();
