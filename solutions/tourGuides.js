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
    const arr = readIntArray();
    const INF = n + 1;
    const NEG_INF = -2 * n - 5;

    let size = 1;
    while (size < n) size <<= 1;

    const maxB = new Int32Array(size << 1);
    maxB.fill(NEG_INF);
    const minA = new Int32Array(size << 1);
    minA.fill(INF);

    const order = new Int32Array(n);
    const bVals = new Int32Array(n);
    const aVals = new Int32Array(n);

    for (let i = 0; i < n; i++) {
      const idx = i + 1;
      const a = arr[i] > n ? INF : arr[i];
      aVals[i] = a;
      const b = idx - a;
      bVals[i] = b;
      maxB[size + i] = b;
      order[i] = i;
    }

    for (let i = size - 1; i >= 1; i--) {
      const l = maxB[i << 1];
      const r = maxB[(i << 1) | 1];
      maxB[i] = l > r ? l : r;
    }

    order.sort((i, j) => bVals[i] - bVals[j]);

    const activate = (pos, val) => {
      let idx = size + pos;
      minA[idx] = val;
      for (idx >>= 1; idx >= 1; idx >>= 1) {
        const l = minA[idx << 1];
        const r = minA[(idx << 1) | 1];
        minA[idx] = l < r ? l : r;
      }
    };

    const queryMinA = (l, r) => {
      let res = INF;
      let left = l + size;
      let right = r + size;
      while (left <= right) {
        if ((left & 1) === 1) {
          if (minA[left] < res) res = minA[left];
          left++;
        }
        if ((right & 1) === 0) {
          if (minA[right] < res) res = minA[right];
          right--;
        }
        left >>= 1;
        right >>= 1;
      }
      return res;
    };

    const findFirstB = (startPos, threshold) => {
      let node = 1;
      let l = 0;
      let r = size - 1;
      const stackNode = [];
      const stackL = [];
      const stackR = [];
      stackNode.push(node);
      stackL.push(l);
      stackR.push(r);
      while (stackNode.length > 0) {
        node = stackNode.pop();
        l = stackL.pop();
        r = stackR.pop();
        if (r < startPos || maxB[node] < threshold) continue;
        if (l === r) return l;
        const mid = (l + r) >> 1;
        stackNode.push((node << 1) | 1);
        stackL.push(mid + 1);
        stackR.push(r);
        stackNode.push(node << 1);
        stackL.push(l);
        stackR.push(mid);
      }
      return -1;
    };

    let ans = 0;
    let last = 0;
    let ptr = 0;

    while (last < n) {
      while (ptr < n && bVals[order[ptr]] < last) {
        const idx = order[ptr];
        if (aVals[idx] <= n) {
          activate(idx, aVals[idx]);
        }
        ptr++;
      }

      let bestR = INF;
      const posA = findFirstB(last, last);
      if (posA !== -1 && posA + 1 < bestR) {
        bestR = posA + 1;
      }

      const bestA = queryMinA(last, n - 1);
      if (bestA <= n) {
        const cand = last + bestA;
        if (cand < bestR) bestR = cand;
      }

      if (bestR > n) break;
      ans++;
      last = bestR;
    }

    print(ans);
  }
}

solve();
printAll();
