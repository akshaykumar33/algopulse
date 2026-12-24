const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;

function nextInt() {
  return parseInt(data[ptr++], 10);
}

const MOD = 1000000007;

function mulMod(a, b) {
  const hi = a >>> 15;
  const lo = a & 32767;
  let r = (hi * b) % MOD;
  r = (r * 32768 + lo * b) % MOD;
  return r;
}

const out = [];

function solve() {
  const T = nextInt();
  for (let tc = 0; tc < T; tc++) {
    const n = nextInt();
    const m = nextInt();
    const p = new Int32Array(n + 1);
    const src = new Int32Array(n + 1);
    for (let i = 1; i <= n; i++) {
      p[i] = nextInt();
      src[i] = i;
    }
    const a = new Int32Array(n + 1);
    for (let i = 1; i <= n; i++) a[i] = nextInt();

    for (let i = 1; i <= n; i++) {
      src[i] = src[p[i]];
    }

    const inS = new Uint8Array(n + 1);
    for (let i = 1; i <= n; i++) inS[src[i]] = 1;

    let fixedVal = 0;
    let ok = true;
    let ans = 1;
    const mMod = m % MOD;
    for (let i = 1; i <= n; i++) {
      if (inS[i]) {
        if (a[i] > 0) {
          if (fixedVal === 0) fixedVal = a[i];
          else if (fixedVal !== a[i]) {
            ok = false;
            break;
          }
        }
      } else {
        if (a[i] === 0) {
          ans = mulMod(ans, mMod);
        }
      }
    }

    if (!ok) {
      out.push(0);
    } else {
      if (fixedVal === 0) ans = mulMod(ans, mMod);
      out.push(ans);
    }
  }
}

solve();
console.log(out.join('\n'));
