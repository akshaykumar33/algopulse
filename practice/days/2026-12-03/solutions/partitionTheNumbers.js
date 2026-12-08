const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const T = parseInt(toks[ptr++], 10);
  const out = [];
  for (let tc = 0; tc < T; tc++) {
    const x = parseInt(toks[ptr++], 10);
    const n = parseInt(toks[ptr++], 10);
    const s = (n * (n + 1)) / 2 - x;
    if (n <= 3 || s % 2 !== 0) {
      out.push('impossible');
      continue;
    }
    let rem = s / 2;
    const ans = new Uint8Array(n + 1).fill(49);
    ans[x] = 50;
    for (let i = n; i >= 1 && rem > 0; i--) {
      if (i === x) continue;
      if (i <= rem && rem - i !== x) {
        ans[i] = 48;
        rem -= i;
      }
    }
    if (rem !== 0) {
      out.push('impossible');
      continue;
    }
    out.push(Buffer.from(ans.subarray(1)).toString('ascii'));
  }
  console.log(out.join('\n'));
}

solve();
