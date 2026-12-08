const fs = require('fs');

function solve() {
  const input = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
  if (input.length === 1 && input[0] === '') return;
  let ptr = 0;
  const n = parseInt(input[ptr++], 10);
  const x = parseInt(input[ptr++], 10);
  let lt = 0;
  let eq = 0;
  let gt = 0;
  for (let i = 0; i < n; i++) {
    const v = parseInt(input[ptr++], 10);
    if (v < x) lt++;
    else if (v === x) eq++;
    else gt++;
  }
  let ans = 0;
  if (eq === 0) {
    eq = 1;
    ans = 1;
  }
  let m = lt + eq + gt;
  while (true) {
    const pos = (m + 1) >> 1;
    if (lt < pos && pos <= lt + eq) break;
    eq++;
    m++;
    ans++;
  }
  console.log(ans);
}

solve();
