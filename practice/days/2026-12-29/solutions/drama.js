const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\r?\n/);
let inputIndex = 0;

const readLine = () => input[inputIndex++];
const readInt = () => parseInt(readLine(), 10);
const readIntArray = () => readLine().trim().split(/\s+/).map(Number);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = readInt();
  const cnt = new Int32Array(128);
  const dp = new Int32Array(64);
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const a = readIntArray();
    cnt.fill(0);
    let total = 0;
    for (let i = 0; i < n; i++) {
      cnt[a[i]]++;
      total |= a[i];
    }
    let minK = n + 1;
    for (let h = 0; h < 7; h++) {
      const bitH = 1 << h;
      if ((total & bitH) === 0) continue;
      let base = 0;
      let curMask = 0;
      for (let v = 0; v < 128; v++) {
        if (cnt[v] > 0 && (v & bitH) !== 0) {
          base += cnt[v];
          curMask |= v;
        }
      }
      if (base >= n) continue;
      const highMask = total & (~((1 << (h + 1)) - 1));
      const needRaw = highMask & (~curMask);
      if (needRaw === 0) {
        if (base < minK) minK = base;
        continue;
      }
      const need = needRaw >> (h + 1);
      const size = need + 1;
      for (let m = 0; m < size; m++) dp[m] = 100;
      dp[0] = 0;
      for (let v = 0; v < 128; v++) {
        if (cnt[v] === 0 || (v & bitH) !== 0) continue;
        const mv = (v & needRaw) >> (h + 1);
        if (mv === 0) continue;
        for (let m = 0; m < size; m++) {
          if (dp[m] === 100) continue;
          const nm = m | mv;
          if (dp[m] + 1 < dp[nm]) dp[nm] = dp[m] + 1;
        }
      }
      const extra = dp[need];
      if (extra < 100 && base + extra < n) {
        if (base + extra < minK) minK = base + extra;
      }
    }
    print(minK <= n ? n - minK : 0);
  }
}

solve();
printAll();
