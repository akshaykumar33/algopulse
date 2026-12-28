const fs = require('fs');
const data = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

const readInt = () => parseInt(data[ptr++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const a = readInt();
    const b = readInt();
    const c = readInt();
    const x = readInt();
    const y = readInt();
    const z = readInt();
    let ans = 0;
    for (let i = 0; i <= 20; i++) {
      const rem1 = 240 - i * a;
      if (rem1 < 0) break;
      for (let j = 0; j <= 20; j++) {
        const rem2 = rem1 - j * b;
        if (rem2 < 0) break;
        const k = Math.min(20, Math.floor(rem2 / c));
        const score = i * x + j * y + k * z;
        if (score > ans) ans = score;
      }
    }
    print(ans);
  }
}

solve();
printAll();
