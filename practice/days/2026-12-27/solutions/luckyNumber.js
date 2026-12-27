const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim();
const tokens = data.length ? data.split(/\s+/) : [];
let ptr = 0;

const readInt = () => parseInt(tokens[ptr++], 10);
const readStr = () => tokens[ptr++];

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

const MOD = 1000000007;
const MAXN = 1005;

function mulMod(a, b) {
  return Number((BigInt(a) * BigInt(b)) % 1000000007n);
}

function powMod(base, exp) {
  let res = 1n;
  let b = BigInt(base) % 1000000007n;
  let e = BigInt(exp);
  while (e > 0n) {
    if (e & 1n) res = (res * b) % 1000000007n;
    b = (b * b) % 1000000007n;
    e >>= 1n;
  }
  return Number(res);
}

const fact = new Float64Array(MAXN);
const invFact = new Float64Array(MAXN);
const pow2 = new Float64Array(MAXN);
const pow8 = new Float64Array(MAXN);

fact[0] = 1;
pow2[0] = 1;
pow8[0] = 1;
for (let i = 1; i < MAXN; i++) {
  fact[i] = mulMod(fact[i - 1], i);
  pow2[i] = (pow2[i - 1] * 2) % MOD;
  pow8[i] = (pow8[i - 1] * 8) % MOD;
}
invFact[MAXN - 1] = powMod(fact[MAXN - 1], MOD - 2);
for (let i = MAXN - 2; i >= 0; i--) {
  invFact[i] = mulMod(invFact[i + 1], i + 1);
}

const lucky = [4, 7, 44, 47, 74, 77, 444, 447, 474, 477, 744, 747, 774, 777];
const luckySet = new Set(lucky);

function comb(n, k) {
  if (k < 0 || k > n) return 0;
  return mulMod(fact[n], mulMod(invFact[k], invFact[n - k]));
}

function ways(rem, need) {
  if (need < 0 || need > rem) return 0;
  return mulMod(comb(rem, need), mulMod(pow2[need], pow8[rem - need]));
}

function isLuckyStr(s) {
  let cnt = 0;
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    if (ch === '4' || ch === '7') cnt++;
  }
  return luckySet.has(cnt) ? 1 : 0;
}

function countLE(s) {
  const len = s.length;
  let luckySoFar = 0;
  let res = 0;
  for (let i = 0; i < len; i++) {
    const cur = s.charCodeAt(i) - 48;
    const rem = len - 1 - i;
    let nonLuckyDigits = cur;
    let luckyDigits = 0;
    if (cur > 4) {
      luckyDigits++;
      nonLuckyDigits--;
    }
    if (cur > 7) {
      luckyDigits++;
      nonLuckyDigits--;
    }
    if (nonLuckyDigits > 0 || luckyDigits > 0) {
      for (let j = 0; j < lucky.length; j++) {
        const target = lucky[j];
        if (nonLuckyDigits > 0) {
          const w = ways(rem, target - luckySoFar);
          if (w) res = (res + mulMod(nonLuckyDigits, w)) % MOD;
        }
        if (luckyDigits > 0) {
          const w = ways(rem, target - luckySoFar - 1);
          if (w) res = (res + mulMod(luckyDigits, w)) % MOD;
        }
      }
    }
    if (cur === 4 || cur === 7) luckySoFar++;
  }
  if (luckySet.has(luckySoFar)) {
    res++;
    if (res === MOD) res = 0;
  }
  return res;
}

function solve() {
  if (!tokens.length) return;
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const L = readStr();
    const R = readStr();
    let ans = countLE(R) - countLE(L) + isLuckyStr(L);
    ans = ((ans % MOD) + MOD) % MOD;
    print(ans);
  }
}

solve();
printAll();
