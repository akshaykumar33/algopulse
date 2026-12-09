const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  const t = +data[ptr++];
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const a = +data[ptr++];
    const b = +data[ptr++];
    const s = data[ptr++];
    const n = s.length;
    let firstOne = -1;
    for (let i = 0; i < n; i++) {
      if (s[i] === '1') {
        firstOne = i;
        break;
      }
    }
    if (firstOne === -1) {
      out.push(0);
      continue;
    }
    let ans = a;
    let zeros = 0;
    for (let i = firstOne; i < n; i++) {
      if (s[i] === '0') {
        zeros++;
      } else {
        if (zeros > 0) {
          const mergeCost = zeros * b;
          ans += mergeCost < a ? mergeCost : a;
          zeros = 0;
        }
      }
    }
    out.push(ans);
  }
  console.log(out.join('\n'));
}

solve();
