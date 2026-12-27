const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\r?\n/);
let inputIndex = 0;

const readLine = () => input[inputIndex++];
const readInt = () => parseInt(readLine(), 10);
const readIntArray = () => readLine().trim().split(/\s+/).map(Number);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

const fib = [0, 1, 2];
for (let i = 3; i <= 11; i++) fib.push(fib[i - 1] + fib[i - 2]);

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const [n, m] = readIntArray();
    const fn = fib[n];
    const fn1 = fib[n + 1];
    let res = '';
    for (let i = 0; i < m; i++) {
      let [a, b, c] = readIntArray();
      if (a > b) {
        const tmp = a;
        a = b;
        b = tmp;
      }
      if (b > c) {
        const tmp = b;
        b = c;
        c = tmp;
      }
      if (a > b) {
        const tmp = a;
        a = b;
        b = tmp;
      }
      res += a >= fn && b >= fn && c >= fn1 ? '1' : '0';
    }
    print(res);
  }
}

solve();
printAll();
