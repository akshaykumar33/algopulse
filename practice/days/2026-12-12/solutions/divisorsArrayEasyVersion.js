const fs = require('fs');
const buf = fs.readFileSync(0, 'utf-8');
let pos = 0;
const len = buf.length;

function nextInt() {
  while (pos < len && buf.charCodeAt(pos) <= 32) pos++;
  let res = 0;
  while (pos < len && buf.charCodeAt(pos) > 32) {
    res = res * 10 + (buf.charCodeAt(pos) - 48);
    pos++;
  }
  return res;
}

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

const MOD = 1000000007;
const MAXA = 100000;

function mul(a, b) {
  return (((a >>> 15) * b) % MOD * 32768 + (a & 32767) * b) % MOD;
}

function modPow(a, e) {
  let res = 1;
  let base = a % MOD;
  while (e > 0) {
    if (e & 1) res = mul(res, base);
    base = mul(base, base);
    e >>>= 1;
  }
  return res;
}

const spf = new Int32Array(MAXA + 1);
for (let i = 2; i <= MAXA; i++) {
  if (spf[i] === 0) {
    spf[i] = i;
    if (i * i <= MAXA) {
      for (let j = i * i; j <= MAXA; j += i) {
        if (spf[j] === 0) spf[j] = i;
      }
    }
  }
}

function solve() {
  const n = nextInt();
  const m = nextInt();
  const expM = new Int32Array(m + 1);
  let base = 1;
  for (let p = 2; p <= m; p++) {
    if (spf[p] === p) {
      let e = 0;
      let pw = p;
      while (pw <= m) {
        e += Math.floor(m / pw);
        pw *= p;
      }
      expM[p] = e;
      base = mul(base, e + 1);
    }
  }
  const inv = new Int32Array(110);
  for (let i = 1; i < 110; i++) inv[i] = modPow(i, MOD - 2);
  const res = new Int32Array(n);
  for (let i = 0; i < n; i++) {
    let x = nextInt();
    let cur = base;
    while (x > 1) {
      const p = spf[x];
      let cnt = 0;
      while (spf[x] === p) {
        x = (x / p) | 0;
        cnt++;
      }
      const ep = p <= m ? expM[p] : 0;
      if (ep > 0) cur = mul(cur, inv[ep + 1]);
      cur = mul(cur, ep + cnt + 1);
    }
    res[i] = cur;
  }
  print(res.join(' '));
}

solve();
printAll();
