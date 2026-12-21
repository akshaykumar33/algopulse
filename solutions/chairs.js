const fs = require('fs');
const input = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;

const out = [];

function solve() {
  const T = Number(input[ptr++]);
  for (let tc = 0; tc < T; tc++) {
    const n = Number(input[ptr++]);
    const s = input[ptr++];
    let zeros = 0;
    let firstOne = -1;
    for (let i = 0; i < n; i++) {
      if (s.charCodeAt(i) === 48) zeros++;
      else if (firstOne === -1) firstOne = i;
    }
    let maxRun = 0;
    let cur = 0;
    for (let k = 0; k < n; k++) {
      const idx = (firstOne + k) % n;
      if (s.charCodeAt(idx) === 48) {
        cur++;
        if (cur > maxRun) maxRun = cur;
      } else {
        cur = 0;
      }
    }
    out.push(zeros - maxRun);
  }
  console.log(out.join('\n'));
}

solve();
