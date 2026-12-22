const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let inputIndex = 0;

const readInt = () => parseInt(input[inputIndex++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

const MOD = 1000000007;

function mulMod(a, b) {
  const ah = a >>> 15;
  const al = a & 32767;
  return (((ah * b) % MOD) * 32768 + al * b) % MOD;
}

function powMod(base, exp) {
  let res = 1;
  let b = base % MOD;
  let e = exp;
  while (e > 0) {
    if (e & 1) res = mulMod(res, b);
    b = mulMod(b, b);
    e = Math.floor(e / 2);
  }
  return res;
}

function solve() {
  if (input.length === 0 || input[0] === '') return;
  const n = readInt();
  const a = new Int32Array(n);
  for (let i = 0; i < n; i++) a[i] = readInt();

  for (let i = 0; i + 1 < n; i++) {
    if (a[i] === a[i + 1]) {
      print(0);
      return;
    }
  }

  const mxV = new Int32Array(n);
  const mxL = new Int32Array(n);
  const mxR = new Int32Array(n);
  let mxTop = 0;

  const mnV = new Int32Array(n);
  const mnL = new Int32Array(n);
  const mnR = new Int32Array(n);
  let mnTop = 0;

  mxV[0] = a[0];
  mxL[0] = 0;
  mxR[0] = 0;
  mxTop = 1;

  mnV[0] = a[0];
  mnL[0] = 0;
  mnR[0] = 0;
  mnTop = 1;

  let curNum = 1;
  let curDen = 1;
  let ansNum = 1;
  let ansDen = 1;

  for (let r = 1; r < n; r++) {
    const val = a[r];
    const limit = r - 2;

    let newMxL = r;
    while (mxTop > 0 && mxV[mxTop - 1] <= val) {
      mxTop--;
      const oldMx = mxV[mxTop];
      const segL = mxL[mxTop];
      const segR = mxR[mxTop] < limit ? mxR[mxTop] : limit;
      newMxL = segL;
      if (segL <= segR && oldMx !== val) {
        for (let k = mnTop - 1; k >= 0; k--) {
          const kR = mnR[k];
          if (kR < segL) break;
          const kL = mnL[k];
          const lo = segL > kL ? segL : kL;
          const hi = segR < kR ? segR : kR;
          if (lo <= hi) {
            const len = hi - lo + 1;
            const mn = mnV[k];
            curDen = mulMod(curDen, powMod(oldMx - mn, len));
            curNum = mulMod(curNum, powMod(val - mn, len));
          }
        }
      }
    }
    mxV[mxTop] = val;
    mxL[mxTop] = newMxL;
    mxR[mxTop] = r;
    mxTop++;

    let newMnL = r;
    while (mnTop > 0 && mnV[mnTop - 1] >= val) {
      mnTop--;
      const oldMn = mnV[mnTop];
      const segL = mnL[mnTop];
      const segR = mnR[mnTop] < limit ? mnR[mnTop] : limit;
      newMnL = segL;
      if (segL <= segR && oldMn !== val) {
        for (let k = mxTop - 1; k >= 0; k--) {
          const kR = mxR[k];
          if (kR < segL) break;
          const kL = mxL[k];
          const lo = segL > kL ? segL : kL;
          const hi = segR < kR ? segR : kR;
          if (lo <= hi) {
            const len = hi - lo + 1;
            const mx = mxV[k];
            curDen = mulMod(curDen, powMod(mx - oldMn, len));
            curNum = mulMod(curNum, powMod(mx - val, len));
          }
        }
      }
    }
    mnV[mnTop] = val;
    mnL[mnTop] = newMnL;
    mnR[mnTop] = r;
    mnTop++;

    const diff = val > a[r - 1] ? val - a[r - 1] : a[r - 1] - val;
    curNum = mulMod(curNum, diff);

    ansNum = mulMod(ansNum, curNum);
    ansDen = mulMod(ansDen, curDen);
  }

  print(mulMod(ansNum, powMod(ansDen, MOD - 2)));
}

solve();
printAll();
