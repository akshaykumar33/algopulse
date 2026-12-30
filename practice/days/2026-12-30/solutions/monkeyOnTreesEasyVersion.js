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
    const v = new Int32Array(n);
    for (let i = 0; i < n; i++) {
      const [x, h] = readIntArray();
      v[i] = x + h;
    }

    const start = v[0];
    const target = v[n - 1];
    if (target <= start) {
      print(0);
      continue;
    }

    let cur = start;
    for (let i = 1; i < n - 1; i++) {
      if (v[i] === cur + 1) {
        cur++;
        if (cur === target - 1) break;
      }
    }

    if (cur >= target - 1) {
      print(target - start);
    } else {
      print(-1);
    }
  }
}

solve();
printAll();
