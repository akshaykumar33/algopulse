const fs = require('fs');
const input = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;

const MOD = 1337;
const MAXP = 105;

const dpP = Array.from({ length: MAXP }, () => new Int8Array(14));
const dpS = Array.from({ length: MAXP }, () => new Int32Array(14));

for (let rem = 0; rem < 7; rem++) {
  for (let h = 0; h < 2; h++) {
    const idx = rem * 2 + h;
    const is7 = rem === 0 || h === 1 ? 1 : 0;
    dpP[0][idx] = is7;
    dpS[0][idx] = is7 ? MOD - 1 : 1;
  }
}

for (let pos = 1; pos < MAXP; pos++) {
  for (let rem = 0; rem < 7; rem++) {
    for (let h = 0; h < 2; h++) {
      let curP = 0;
      let curS = 0;
      for (let d = 0; d <= 9; d++) {
        const nr = (rem * 10 + d) % 7;
        const nh = h || d === 7 ? 1 : 0;
        const cIdx = nr * 2 + nh;
        const sAdd = curP === 0 ? dpS[pos - 1][cIdx] : (MOD - dpS[pos - 1][cIdx]) % MOD;
        curS += sAdd;
        if (curS >= MOD) curS -= MOD;
        curP ^= dpP[pos - 1][cIdx];
      }
      const idx = rem * 2 + h;
      dpP[pos][idx] = curP;
      dpS[pos][idx] = curS;
    }
  }
}

function solveNum(s) {
  const len = s.length;
  let curP = 0;
  let curS = 0;
  let rem = 0;
  let h = 0;

  for (let i = 0; i < len; i++) {
    const lim = s.charCodeAt(i) - 48;
    const pos = len - 1 - i;
    for (let d = 0; d < lim; d++) {
      const nr = (rem * 10 + d) % 7;
      const nh = h || d === 7 ? 1 : 0;
      const cIdx = nr * 2 + nh;
      const p2 = dpP[pos][cIdx];
      const s2 = dpS[pos][cIdx];
      const sAdd = curP === 0 ? s2 : (MOD - s2) % MOD;
      curS += sAdd;
      if (curS >= MOD) curS -= MOD;
      curP ^= p2;
    }
    rem = (rem * 10 + lim) % 7;
    if (lim === 7) h = 1;
  }

  const is7 = rem === 0 || h === 1 ? 1 : 0;
  const sLast = is7 ? MOD - 1 : 1;
  const sAdd = curP === 0 ? sLast : (MOD - sLast) % MOD;
  curS = (curS + sAdd) % MOD;

  const s1 = (MOD - 1 - curS + MOD) % MOD;
  let ans = (1 + s1) % MOD;
  if (ans === 0) ans = MOD;
  return ans;
}

const out = [];
const T = Number(input[ptr++]);

for (let t = 0; t < T; t++) {
  const nStr = input[ptr++];
  const mStr = (BigInt(nStr) - 1n).toString();
  out.push(solveNum(mStr));
}

console.log(out.join('\n'));
