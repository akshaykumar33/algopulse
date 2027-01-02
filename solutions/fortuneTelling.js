const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let idx = 0;
const nextNum = () => Number(data[idx++]);

const output = [];

function solve() {
  if (data.length === 0 || data[0] === '') return;
  const T = nextNum();
  for (let t = 0; t < T; t++) {
    const n = nextNum();
    const x = nextNum();
    const y = nextNum();
    let parity = x % 2;
    for (let i = 0; i < n; i++) {
      const v = nextNum();
      parity ^= v % 2;
    }
    output.push(parity === y % 2 ? 'Alice' : 'Bob');
  }
}

solve();
console.log(output.join('\n'));
