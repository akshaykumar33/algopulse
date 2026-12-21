const fs = require('fs');
const buf = fs.readFileSync(0);
let ptr = 0;
const len = buf.length;

function nextInt() {
  while (ptr < len && buf[ptr] <= 32) ptr++;
  let num = 0;
  while (ptr < len && buf[ptr] > 32) {
    num = num * 10 + (buf[ptr++] - 48);
  }
  return num;
}

function gcd(a, b) {
  while (b !== 0) {
    const t = a % b;
    a = b;
    b = t;
  }
  return a;
}

function solve() {
  const n = nextInt();
  const a = new Int32Array(n);
  for (let i = 0; i < n; i++) a[i] = nextInt();

  const pref = new Int32Array(n);
  pref[0] = a[0];
  for (let i = 1; i < n; i++) {
    pref[i] = gcd(pref[i - 1], a[i]);
  }

  const suff = new Int32Array(n);
  suff[n - 1] = a[n - 1];
  for (let i = n - 2; i >= 0; i--) {
    suff[i] = gcd(suff[i + 1], a[i]);
  }

  let ans = pref[n - 1];
  for (let i = 1; i < n - 1; i++) {
    ans += pref[i] < suff[i] ? pref[i] : suff[i];
  }

  process.stdout.write(ans + '\n');
}

solve();
