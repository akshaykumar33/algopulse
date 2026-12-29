const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\r?\n/);
let inputIndex = 0;

const readLine = () => input[inputIndex++];
const readInt = () => parseInt(readLine(), 10);
const readIntArray = () => readLine().trim().split(/\s+/).map(Number);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

const MOD = 998244353;

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const a = readIntArray();
    let maxVal = 0;
    let maxCnt = 1;
    let minVal = 0;
    let minCnt = 1;
    for (let i = 0; i < n; i++) {
      const x = a[i];
      const statesVal = maxVal === minVal ? [maxVal] : [maxVal, minVal];
      const statesCnt = maxVal === minVal ? [maxCnt] : [maxCnt, minCnt];
      let nMax = -Infinity;
      let nMin = Infinity;
      for (let j = 0; j < statesVal.length; j++) {
        const v1 = statesVal[j] + x;
        const v2 = v1 < 0 ? -v1 : v1;
        if (v1 > nMax) nMax = v1;
        if (v1 < nMin) nMin = v1;
        if (v2 > nMax) nMax = v2;
        if (v2 < nMin) nMin = v2;
      }
      let nMaxCnt = 0;
      let nMinCnt = 0;
      for (let j = 0; j < statesVal.length; j++) {
        const c = statesCnt[j];
        const v1 = statesVal[j] + x;
        const v2 = v1 < 0 ? -v1 : v1;
        if (v1 === nMax) nMaxCnt += c;
        if (v2 === nMax) nMaxCnt += c;
        if (v1 === nMin) nMinCnt += c;
        if (v2 === nMin) nMinCnt += c;
      }
      maxVal = nMax;
      minVal = nMin;
      maxCnt = nMaxCnt % MOD;
      minCnt = nMinCnt % MOD;
    }
    print(maxCnt);
  }
}

solve();
printAll();
