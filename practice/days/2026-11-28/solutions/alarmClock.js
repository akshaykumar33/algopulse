const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\r?\n/);
let inputIndex = 0;

const readLine = () => input[inputIndex++];
const readIntArray = () => readLine().trim().split(/\s+/).map(Number);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const [n, m, k] = readIntArray();
  const a = Int32Array.from(readIntArray()).sort();
  const kept = new Int32Array(n);
  let head = 0, tail = 0, ans = 0;
  for (let i = 0; i < n; i++) {
    while (head < tail && kept[head] <= a[i] - m) head++;
    if (tail - head + 1 >= k) ans++;
    else kept[tail++] = a[i];
  }
  print(ans);
}

solve();
printAll();
