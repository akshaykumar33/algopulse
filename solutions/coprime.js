const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\r?\n/);
let inputIndex = 0;

const readLine = () => input[inputIndex++];
const readInt = () => parseInt(readLine(), 10);
const readIntArray = () => readLine().trim().split(/\s+/).map(Number);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

const gcd = (a, b) => {
  while (b !== 0) {
    const tmp = a % b;
    a = b;
    b = tmp;
  }
  return a;
};

function solve() {
  const T = readInt();
  const last = new Int32Array(1001);
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const a = readIntArray();
    last.fill(0);
    for (let i = 0; i < n; i++) {
      last[a[i]] = i + 1;
    }
    const vals = [];
    for (let v = 1; v <= 1000; v++) {
      if (last[v] > 0) vals.push(v);
    }
    let ans = -1;
    for (let i = 0; i < vals.length; i++) {
      const u = vals[i];
      for (let j = i; j < vals.length; j++) {
        const v = vals[j];
        if (gcd(u, v) === 1) {
          const sum = last[u] + last[v];
          if (sum > ans) ans = sum;
        }
      }
    }
    print(ans);
  }
}

solve();
printAll();
