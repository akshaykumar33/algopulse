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
    const parts = readLine().trim().split(/\s+/);
    const n = Number(parts[0]);
    const m = BigInt(parts[1]);
    const a = readIntArray();
    const c = readIntArray();
    const idx = new Int32Array(n);
    for (let i = 0; i < n; i++) idx[i] = i;
    idx.sort((i, j) => a[i] - a[j]);

    let ans = 0n;
    for (let i = 0; i < n; i++) {
      const id = idx[i];
      const x = BigInt(a[id]);
      const cx = BigInt(c[id]);
      const maxX = m / x;
      const t1 = cx < maxX ? cx : maxX;
      const single = t1 * x;
      if (single > ans) ans = single;

      if (i + 1 < n) {
        const nid = idx[i + 1];
        if (a[nid] === a[id] + 1) {
          const y = BigInt(a[nid]);
          const cy = BigInt(c[nid]);
          let rem = m - t1 * x;
          const maxY = rem / y;
          const t2 = cy < maxY ? cy : maxY;
          rem -= t2 * y;
          const avail = cy - t2;
          let swaps = t1 < avail ? t1 : avail;
          if (rem < swaps) swaps = rem;
          const val = t1 * x + t2 * y + swaps;
          if (val > ans) ans = val;
        }
      }
    }
    print(ans.toString());
  }
}

solve();
printAll();
