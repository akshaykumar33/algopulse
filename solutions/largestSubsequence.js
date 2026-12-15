const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (input.length === 0 || input[0] === '') return;
  const T = parseInt(input[ptr++], 10);
  const out = [];
  for (let t = 0; t < T; t++) {
    const n = parseInt(input[ptr++], 10);
    const s = input[ptr++];
    let fa = -1;
    let la = -1;
    let fb = -1;
    let lb = -1;
    for (let i = 0; i < n; i++) {
      if (s.charCodeAt(i) === 97) {
        if (fa === -1) fa = i;
        la = i;
      } else {
        if (fb === -1) fb = i;
        lb = i;
      }
    }
    let ans = 0;
    if (fa !== -1) ans = Math.max(ans, la - fa + 1);
    if (fb !== -1) ans = Math.max(ans, lb - fb + 1);
    out.push(String(ans));
  }
  console.log(out.join('\n'));
}

solve();
