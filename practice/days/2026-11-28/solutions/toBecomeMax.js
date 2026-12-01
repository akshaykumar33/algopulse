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
  for (let t = 0; t < T; t++) {
    const [n, k] = readIntArray();
    const a = readIntArray();
    let ans = 0;
    for (const v of a) ans = Math.max(ans, v);
    for (let i = 0; i < n - 1; i++) {
      let lo = a[i], hi = a[i] + k;
      while (lo < hi) {
        const mid = Math.floor((lo + hi + 1) / 2);
        let cost = 0, ok = false;
        for (let j = i; j < n; j++) {
          const need = mid - (j - i);
          if (a[j] >= need) { ok = true; break; }
          if (j === n - 1) break;
          cost += need - a[j];
          if (cost > k) break;
        }
        if (ok && cost <= k) lo = mid;
        else hi = mid - 1;
      }
      ans = Math.max(ans, lo);
    }
    print(ans);
  }
}

solve();
printAll();
