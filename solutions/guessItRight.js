const fs = require('fs');
const data = fs.readFileSync(0, 'utf8');
let pos = 0;
const len = data.length;

function readInt() {
  while (pos < len && data.charCodeAt(pos) <= 32) pos++;
  let num = 0;
  while (pos < len) {
    const c = data.charCodeAt(pos);
    if (c <= 32) break;
    num = num * 10 + (c - 48);
    pos++;
  }
  return num;
}

const MOD = 1000000007;

function power(base, exp) {
  let res = 1;
  let b = base % MOD;
  let e = exp;
  while (e > 0) {
    if (e % 2 === 1) res = Number((BigInt(res) * BigInt(b)) % BigInt(MOD));
    b = Number((BigInt(b) * BigInt(b)) % BigInt(MOD));
    e = Math.floor(e / 2);
  }
  return res;
}

function modInverse(n) {
  return power(n, MOD - 2);
}

function solve() {
  const T = readInt();
  const out = new Array(T);
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const k = readInt();
    const m = readInt();

    const p = Math.floor((m + 1) / 2);
    const invN = modInverse(n);
    const ratio = Number((BigInt(n - 1) * BigInt(invN)) % BigInt(MOD));
    let fail = power(ratio, p);

    if (m % 2 === 0) {
      const s = n + k;
      const invS = modInverse(s);
      const ratio2 = Number((BigInt(s - 1) * BigInt(invS)) % BigInt(MOD));
      fail = Number((BigInt(fail) * BigInt(ratio2)) % BigInt(MOD));
    }

    const ans = (1 - fail + MOD) % MOD;
    out[t] = ans;
  }
  console.log(out.join('\n'));
}

solve();
