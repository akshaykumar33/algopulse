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
    const n = readInt();
    const p = readIntArray();
    const len = 1 << n;
    let ok = true;

    const check = (l, r) => {
      if (!ok) return [0, 0];
      if (l === r) {
        const v = p[l] - 1;
        return [v, v];
      }
      const mid = (l + r) >> 1;
      const left = check(l, mid);
      const right = check(mid + 1, r);
      if (!ok) return [0, 0];
      const mn = left[0] < right[0] ? left[0] : right[0];
      const mx = left[1] > right[1] ? left[1] : right[1];
      const sz = r - l + 1;
      if (mx - mn !== sz - 1 || (mn & (sz - 1)) !== 0) {
        ok = false;
      }
      return [mn, mx];
    };

    check(0, len - 1);
    print(ok ? 'yes' : 'no');
  }
}

solve();
printAll();
