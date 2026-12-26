const fs = require('fs');
const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;
const nextInt = () => parseInt(tokens[ptr++], 10);
const nextStr = () => tokens[ptr++];

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = nextInt();
  for (let t = 0; t < T; t++) {
    const n = nextInt();
    let pos1 = 0;
    let posN = 0;
    for (let i = 1; i <= n; i++) {
      const v = nextInt();
      if (v === 1) pos1 = i;
      if (v === n) posN = i;
    }
    const x = nextStr();
    if (x[0] === '1' || x[n - 1] === '1' || x[pos1 - 1] === '1' || x[posN - 1] === '1') {
      print(-1);
      continue;
    }
    const a = Math.min(pos1, posN);
    const b = Math.max(pos1, posN);
    print(5);
    print(`1 ${pos1}`);
    print(`1 ${posN}`);
    print(`${pos1} ${n}`);
    print(`${posN} ${n}`);
    print(`${a} ${b}`);
  }
}

solve();
printAll();
