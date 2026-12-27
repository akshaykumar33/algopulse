const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let idx = 0;

const readInt = () => parseInt(input[idx++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function isSq(x) {
  const r = Math.floor(Math.sqrt(x));
  return r * r === x;
}

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const total = (n * (n + 1)) / 2;
    if (isSq(total)) {
      print('-1');
      continue;
    }
    const p = new Int32Array(n);
    for (let i = 0; i < n; i++) p[i] = i + 1;
    let sum = 0;
    for (let i = 0; i < n; i++) {
      if (isSq(sum + p[i])) {
        const tmp = p[i];
        p[i] = p[i + 1];
        p[i + 1] = tmp;
      }
      sum += p[i];
    }
    print(p.join(' '));
  }
}

solve();
printAll();
