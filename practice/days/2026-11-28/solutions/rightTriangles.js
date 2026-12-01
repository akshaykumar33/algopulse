const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\r?\n/);
let inputIndex = 0;

const readLine = () => input[inputIndex++];
const readIntArray = () => readLine().trim().split(/\s+/).map(Number);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const [n, m] = readIntArray();
  const g = [];
  const row = new Int32Array(n), col = new Int32Array(m);
  for (let i = 0; i < n; i++) {
    const s = readLine();
    g.push(s);
    for (let j = 0; j < m; j++) if (s.charCodeAt(j) === 42) {
      row[i]++;
      col[j]++;
    }
  }
  let ans = 0;
  for (let i = 0; i < n; i++) {
    const s = g[i];
    for (let j = 0; j < m; j++) if (s.charCodeAt(j) === 42) ans += (row[i] - 1) * (col[j] - 1);
  }
  print(ans);
}

solve();
printAll();
