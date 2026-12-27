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
    const [n, m, k] = readIntArray();
    const grid = new Array(n);
    const cols = m + 1;
    const pref = new Int32Array((n + 1) * cols);
    let total = 0;
    for (let i = 0; i < n; i++) {
      const row = readLine().trim();
      grid[i] = row;
      const rOff = (i + 1) * cols;
      const pOff = i * cols;
      let run = 0;
      for (let j = 0; j < m; j++) {
        if (row.charCodeAt(j) === 103) {
          run++;
          total++;
        }
        pref[rOff + j + 1] = pref[pOff + j + 1] + run;
      }
    }
    if (k === 1) {
      print(total);
      continue;
    }
    const d = k - 1;
    let bestLoss = total;
    for (let i = 0; i < n; i++) {
      const row = grid[i];
      const r1 = i - d < 0 ? 0 : i - d;
      const r2 = i + d >= n ? n - 1 : i + d;
      const o1 = r1 * cols;
      const o2 = (r2 + 1) * cols;
      for (let j = 0; j < m; j++) {
        if (row.charCodeAt(j) !== 46) continue;
        const c1 = j - d < 0 ? 0 : j - d;
        const c2 = j + d >= m ? m - 1 : j + d;
        const loss = pref[o2 + c2 + 1] - pref[o1 + c2 + 1] - pref[o2 + c1] + pref[o1 + c1];
        if (loss < bestLoss) bestLoss = loss;
      }
    }
    print(total - bestLoss);
  }
}

solve();
printAll();
