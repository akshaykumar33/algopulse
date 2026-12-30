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
  const POS_INF = 2000000000;
  const NEG_INF = -2000000000;

  for (let t = 0; t < T; t++) {
    const [n, q] = readIntArray();
    const arr = readIntArray();

    let size = 1;
    while (size < n) size <<= 1;

    const minT = new Int32Array(size << 1).fill(POS_INF);
    const maxT = new Int32Array(size << 1).fill(NEG_INF);

    for (let i = 0; i < n; i++) {
      minT[size + i] = arr[i];
      maxT[size + i] = arr[i];
    }
    for (let i = size - 1; i >= 1; i--) {
      const l = i << 1;
      const r = l | 1;
      minT[i] = minT[l] < minT[r] ? minT[l] : minT[r];
      maxT[i] = maxT[l] > maxT[r] ? maxT[l] : maxT[r];
    }

    const update = (pos, val) => {
      let idx = size + pos;
      minT[idx] = val;
      maxT[idx] = val;
      for (idx >>= 1; idx >= 1; idx >>= 1) {
        const l = idx << 1;
        const r = l | 1;
        minT[idx] = minT[l] < minT[r] ? minT[l] : minT[r];
        maxT[idx] = maxT[l] > maxT[r] ? maxT[l] : maxT[r];
      }
    };

    const query = (x) => {
      if (maxT[1] < x || minT[1] > x) return -1;
      let node = 1;
      let l = 0;
      let r = size - 1;
      while (l < r) {
        const mid = (l + r) >> 1;
        const lc = node << 1;
        const rc = lc | 1;
        if (minT[lc] <= x && x <= maxT[lc]) {
          node = lc;
          r = mid;
        } else if (minT[rc] <= x && x <= maxT[rc]) {
          node = rc;
          l = mid + 1;
        } else {
          return mid + 1;
        }
      }
      return l < n - 1 ? l + 1 : l;
    };

    for (let i = 0; i < q; i++) {
      const qLine = readIntArray();
      if (qLine[0] === 1) {
        update(qLine[1] - 1, qLine[2]);
      } else {
        print(query(qLine[1]));
      }
    }
  }
}

solve();
printAll();
