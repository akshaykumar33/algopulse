const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (input.length === 0 || input[0] === '') return;
  const T = parseInt(input[ptr++], 10);
  const out = [];
  for (let t = 0; t < T; t++) {
    const n = parseInt(input[ptr++], 10);
    ptr++;
    let ans = 0;
    let posSum = 0;
    for (let j = 1; j < n; j++) {
      const aj = parseInt(input[ptr++], 10);
      const val = posSum + aj - j;
      if (val > ans) ans = val;
      if (aj > 0) posSum += aj;
    }
    out.push(String(ans));
  }
  console.log(out.join('\n'));
}

solve();
