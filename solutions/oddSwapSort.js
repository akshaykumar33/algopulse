const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let idx = 0;
const nextInt = () => parseInt(data[idx++], 10);

const output = [];

function solve() {
  if (data.length === 0 || data[0] === '') return;
  const T = nextInt();
  for (let t = 0; t < T; t++) {
    const n = nextInt();
    let lastEven = -1;
    let lastOdd = -1;
    let ok = true;
    for (let i = 0; i < n; i++) {
      const v = nextInt();
      if (v % 2 === 0) {
        if (v < lastEven) ok = false;
        lastEven = v;
      } else {
        if (v < lastOdd) ok = false;
        lastOdd = v;
      }
    }
    output.push(ok ? 'Yes' : 'No');
  }
}

solve();
console.log(output.join('\n'));
