const fs = require('fs');
const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

const readInt = () => parseInt(tokens[ptr++], 10);
const readStr = () => tokens[ptr++];

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = readInt();
  for (let tc = 0; tc < T; tc++) {
    const n = readInt();
    const m = readInt();
    const s = readStr();
    const pref = new Int32Array(n + 1);
    const pMin = new Int32Array(n + 1);
    const pMax = new Int32Array(n + 1);
    for (let i = 1; i <= n; i++) {
      pref[i] = pref[i - 1] + (s.charCodeAt(i - 1) === 43 ? 1 : -1);
      pMin[i] = pMin[i - 1] < pref[i] ? pMin[i - 1] : pref[i];
      pMax[i] = pMax[i - 1] > pref[i] ? pMax[i - 1] : pref[i];
    }
    const sMin = new Int32Array(n + 1);
    const sMax = new Int32Array(n + 1);
    sMin[n] = pref[n];
    sMax[n] = pref[n];
    for (let i = n - 1; i >= 0; i--) {
      sMin[i] = sMin[i + 1] < pref[i] ? sMin[i + 1] : pref[i];
      sMax[i] = sMax[i + 1] > pref[i] ? sMax[i + 1] : pref[i];
    }
    for (let q = 0; q < m; q++) {
      const l = readInt();
      const r = readInt();
      const sh = pref[l - 1] - pref[r];
      const lo = pMin[l - 1] < sMin[r] + sh ? pMin[l - 1] : sMin[r] + sh;
      const hi = pMax[l - 1] > sMax[r] + sh ? pMax[l - 1] : sMax[r] + sh;
      print(hi - lo + 1);
    }
  }
}

solve();
printAll();
