const fs = require('fs');
const buf = fs.readFileSync(0);
let ptr = 0;
const len = buf.length;

function nextInt() {
  while (ptr < len && buf[ptr] <= 32) ptr++;
  let num = 0;
  while (ptr < len && buf[ptr] > 32) {
    num = num * 10 + (buf[ptr++] - 48);
  }
  return num;
}

const out = [];

function solve() {
  const T = nextInt();
  for (let t = 0; t < T; t++) {
    const n = nextInt();
    let c1 = 0;
    let c2 = 0;
    for (let i = 0; i < n; i++) {
      const v = nextInt();
      if (v === 1) c1++;
      else c2++;
    }
    const aliceWins = c2 === 0 ? c1 % 2 === 1 : c1 % 2 === 0;
    out.push(aliceWins ? 'Alice' : 'Bob');
  }
}

solve();
process.stdout.write(out.join('\n') + '\n');
