const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\r?\n/);
let inputIndex = 0;

const readLine = () => input[inputIndex++];
const readIntArray = () => readLine().trim().split(/\s+/).map(Number);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const [n, a, b] = readIntArray();
  let x = -1;
  for (let i = 0; i * a <= n; i++) {
    if ((n - i * a) % b === 0) {
      x = i;
      break;
    }
  }
  if (x === -1) {
    print(-1);
    return;
  }
  const y = (n - x * a) / b;
  const p = new Int32Array(n);
  let s = 0;
  const add = (len) => {
    for (let i = 0; i < len - 1; i++) p[s + i] = s + i + 2;
    p[s + len - 1] = s + 1;
    s += len;
  };
  for (let i = 0; i < x; i++) add(a);
  for (let i = 0; i < y; i++) add(b);
  print(p.join(' '));
}

solve();
printAll();
