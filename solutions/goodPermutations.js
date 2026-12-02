const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8');
let pos = 0;
const len = input.length;

const readInt = () => {
  while (pos < len && input.charCodeAt(pos) <= 32) pos++;
  let res = 0;
  while (pos < len) {
    const c = input.charCodeAt(pos);
    if (c <= 32) break;
    res = res * 10 + (c - 48);
    pos++;
  }
  return res;
};

const readIntArray = (n) => {
  const arr = new Int32Array(n);
  for (let i = 0; i < n; i++) arr[i] = readInt();
  return arr;
};

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const k = readInt();
    const a = readIntArray(n);
    let initUsed = 0;
    for (let i = 0; i < n; i++) {
      if (a[i] !== 0) initUsed |= 1 << a[i];
    }
    let ans = 0;
    function dfs(idx, used, last, asc) {
      if (asc > k || asc + (n - idx) < k) return;
      if (idx === n) {
        ans++;
        return;
      }
      if (a[idx] !== 0) {
        const val = a[idx];
        const nasc = asc + (idx > 0 && val > last ? 1 : 0);
        dfs(idx + 1, used, val, nasc);
      } else {
        for (let val = 1; val <= n; val++) {
          if ((used & (1 << val)) === 0) {
            const nasc = asc + (idx > 0 && val > last ? 1 : 0);
            dfs(idx + 1, used | (1 << val), val, nasc);
          }
        }
      }
    }
    dfs(0, initUsed, 0, 0);
    print(ans);
  }
}

solve();
printAll();
