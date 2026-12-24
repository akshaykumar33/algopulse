const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;

function nextInt() {
  return parseInt(data[ptr++], 10);
}

const out = [];

function solve() {
  const T = nextInt();
  for (let tc = 0; tc < T; tc++) {
    const n = nextInt();
    let root = 0;
    for (let i = 0; i < n; i++) {
      const id = nextInt();
      const s = nextInt();
      root += id - s;
    }
    out.push(root);
  }
}

solve();
console.log(out.join('\n'));
