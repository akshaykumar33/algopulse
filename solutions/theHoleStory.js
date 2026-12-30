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
  const n = readInt();
  const xs = new Int32Array(n);
  const ys = new Int32Array(n);
  let b1 = -1;
  let b2 = -1;

  for (let i = 0; i < n; i++) {
    const [x, y] = readIntArray();
    xs[i] = x;
    ys[i] = y;
    if (y === 0) {
      if (b1 === -1) b1 = i;
      else b2 = i;
    }
  }

  const leftIdx = xs[b1] < xs[b2] ? b1 : b2;
  const heights = [];

  let cur = leftIdx;
  while (true) {
    const nxt = (cur - 1 + n) % n;
    if (ys[cur] === ys[nxt] && ys[cur] > 0) {
      heights.push(ys[cur]);
    }
    if (ys[nxt] === 0) break;
    cur = nxt;
  }

  const m = heights.length;
  let ans = 0;
  for (let i = 0; i < m; i++) {
    const okL = i === 0 || heights[i] > heights[i - 1];
    const okR = i === m - 1 || heights[i] > heights[i + 1];
    if (okL && okR) ans++;
  }

  print(ans);
}

solve();
printAll();
