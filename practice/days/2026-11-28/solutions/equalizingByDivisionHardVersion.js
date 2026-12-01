const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\r?\n/);
let inputIndex = 0;

const readLine = () => input[inputIndex++];
const readIntArray = () => readLine().trim().split(/\s+/).map(Number);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const [n, k] = readIntArray();
  const a = Int32Array.from(readIntArray()).sort();
  const cnt = new Int32Array(200001);
  const sum = new Float64Array(200001);
  let ans = Infinity;
  for (let i = 0; i < n; i++) {
    let x = a[i], steps = 0;
    while (true) {
      if (cnt[x] < k) {
        cnt[x]++;
        sum[x] += steps;
        if (cnt[x] === k && sum[x] < ans) ans = sum[x];
      }
      if (x === 0) break;
      x >>= 1;
      steps++;
    }
  }
  print(ans);
}

solve();
printAll();
