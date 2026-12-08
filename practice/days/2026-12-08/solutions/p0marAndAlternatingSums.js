const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const MOD = 1000000007;
const MAXN = 200005;
const pow2 = new Int32Array(MAXN + 1);
pow2[0] = 1;
for (let i = 1; i <= MAXN; i++) pow2[i] = (pow2[i - 1] * 2) % MOD;
const t = +data[ptr++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = +data[ptr++];
  let neg = 0;
  let distinctPos = 0;
  let adjPairs = 0;
  let prevVal = -1;
  for (let i = 0; i < n; i++) {
    const x = +data[ptr++];
    if (x === -1) {
      neg++;
    } else {
      if (x !== prevVal) {
        if (prevVal !== -1 && prevVal + 1 === x) adjPairs++;
        distinctPos++;
        prevVal = x;
      }
    }
  }
  const posCnt = n - neg;
  const posMult = pow2[posCnt - distinctPos];
  let negTerm;
  if (neg === 0) {
    negTerm = 1;
  } else {
    negTerm = Number((BigInt(pow2[neg - 1]) * BigInt((1 + adjPairs) % MOD)) % 1000000007n);
  }
  out.push(Number((BigInt(posMult) * BigInt(negTerm)) % 1000000007n));
}
console.log(out.join('\n'));
