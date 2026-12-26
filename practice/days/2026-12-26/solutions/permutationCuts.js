const fs = require('fs');
const data = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

const readInt = () => parseInt(data[ptr++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

const MOD = 998244353;

function solve() {
  if (data.length === 0 || data[0] === '') return;
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const m = n - 1;
    const a = new Int32Array(m);
    let maxVal = 0;
    for (let i = 0; i < m; i++) {
      const v = readInt();
      a[i] = v;
      if (v > maxVal) maxVal = v;
    }

    if (maxVal !== m) {
      print(0);
      continue;
    }

    let L = -1;
    let R = -1;
    for (let i = 0; i < m; i++) {
      if (a[i] === m) {
        if (L === -1) L = i;
        R = i;
      }
    }

    let ok = true;
    for (let i = L; i <= R; i++) {
      if (a[i] !== m) {
        ok = false;
        break;
      }
    }
    for (let i = 1; i < L && ok; i++) {
      if (a[i] < a[i - 1]) ok = false;
    }
    for (let i = R + 1; i < m && ok; i++) {
      if (a[i] > a[i - 1]) ok = false;
    }

    if (!ok) {
      print(0);
      continue;
    }

    const fixed = new Uint8Array(n);
    const freeCnt = new Int32Array(n);

    for (let i = 0; i < L; i++) {
      if (i === 0 || a[i] > a[i - 1]) {
        if (fixed[a[i]]) {
          ok = false;
          break;
        }
        fixed[a[i]] = 1;
      } else {
        freeCnt[a[i]]++;
      }
    }

    for (let i = m - 1; i >= L && ok; i--) {
      if (i === m - 1 || a[i] > a[i + 1]) {
        if (fixed[a[i]]) {
          ok = false;
          break;
        }
        fixed[a[i]] = 1;
      } else {
        freeCnt[a[i]]++;
      }
    }

    if (!ok) {
      print(0);
      continue;
    }

    let ways = 1;
    let fixedBefore = 0;
    let usedFree = 0;
    for (let v = 1; v < n; v++) {
      let c = freeCnt[v];
      while (c > 0) {
        const avail = (v - 1) - fixedBefore - usedFree;
        if (avail <= 0) {
          ways = 0;
          break;
        }
        ways = (ways * avail) % MOD;
        usedFree++;
        c--;
      }
      if (ways === 0) break;
      if (fixed[v]) fixedBefore++;
    }

    print((ways * 2) % MOD);
  }
}

solve();
printAll();
