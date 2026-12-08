const fs = require('fs');

function solve() {
  const input = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
  if (!input || input.length === 0 || input[0] === '') return;
  let ptr = 0;
  const t = parseInt(input[ptr++], 10);
  const out = [];

  for (let tc = 0; tc < t; tc++) {
    const r = parseInt(input[ptr++], 10);
    const c = parseInt(input[ptr++], 10);
    if (c === 1 && r > 1) {
      out.push('-1');
      continue;
    }
    let cur = r * c;
    let ans = 0;
    while (cur > 1) {
      cur = Math.floor((cur + c - 1) / c);
      ans++;
    }
    out.push(String(ans));
  }

  console.log(out.join('\n'));
}

solve();
