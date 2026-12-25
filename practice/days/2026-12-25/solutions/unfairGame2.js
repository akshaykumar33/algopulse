const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

const readInt = () => parseInt(input[ptr++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

const C = Array.from({ length: 32 }, () => new Float64Array(32));
for (let i = 0; i < 32; i++) {
  C[i][0] = 1;
  C[i][i] = 1;
  for (let j = 1; j < i; j++) {
    C[i][j] = C[i - 1][j - 1] + C[i - 1][j];
  }
}

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    let n = readInt();
    const k = readInt();
    let d = 0;
    while (n > 1) {
      n = Math.floor(n / 2);
      d++;
    }
    let ans = d + 1 > k ? 1 : 0;
    for (let len = 0; len < d; len++) {
      const start = Math.max(0, k - len);
      for (let j = start; j <= len; j++) {
        ans += C[len][j];
      }
    }
    print(ans);
  }
}

solve();
printAll();
