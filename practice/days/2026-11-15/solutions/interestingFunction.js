const fs = require('fs');

function solve() {
  const input = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
  if (input.length === 1 && input[0] === '') return;
  let ptr = 0;
  const t = parseInt(input[ptr++], 10);
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    let l = parseInt(input[ptr++], 10);
    let r = parseInt(input[ptr++], 10);
    let ans = 0;
    while (r > 0) {
      ans += r - l;
      l = Math.floor(l / 10);
      r = Math.floor(r / 10);
    }
    out.push(ans);
  }
  console.log(out.join('\n'));
}

solve();
