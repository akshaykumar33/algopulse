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
    const p = readIntArray();
    const d = readIntArray();
    const q = readInt();
    const queries = readIntArray();
    const stateCount = n * 2 * k;
    const memo = new Uint8Array(stateCount);
    const path = [];

    for (let qi = 0; qi < q; qi++) {
      const start = queries[qi];
      let lo = 0;
      let hi = n;
      while (lo < hi) {
        const mid = (lo + hi) >> 1;
        if (p[mid] < start) lo = mid + 1;
        else hi = mid;
      }
      if (lo === n) {
        print('YES');
        continue;
      }
      let idx = lo;
      let dir = 1;
      let rem = (p[idx] - start) % k;
      path.length = 0;
      let res = 0;
      while (true) {
        const state = (idx * 2 + dir) * k + rem;
        const m = memo[state];
        if (m === 2 || m === 3) {
          res = m;
          break;
        }
        if (m === 1) {
          res = 3;
          break;
        }
        memo[state] = 1;
        path.push(state);
        if (rem === d[idx]) dir ^= 1;
        const nxt = dir === 1 ? idx + 1 : idx - 1;
        if (nxt < 0 || nxt >= n) {
          res = 2;
          break;
        }
        const dist = dir === 1 ? p[nxt] - p[idx] : p[idx] - p[nxt];
        rem = (rem + dist) % k;
        idx = nxt;
      }
      for (let i = 0; i < path.length; i++) {
        memo[path[i]] = res;
      }
      print(res === 2 ? 'YES' : 'NO');
    }
  }
}

solve();
printAll();
