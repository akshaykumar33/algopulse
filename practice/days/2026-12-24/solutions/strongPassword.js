'use strict';

const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let idx = 0;

function solve() {
  const t = Number(data[idx++]);
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const s = data[idx++];
    const m = Number(data[idx++]);
    const l = data[idx++];
    const r = data[idx++];
    const len = s.length;
    let pos = 0;
    let found = false;
    for (let i = 0; i < m; i++) {
      const lo = l.charCodeAt(i) - 48;
      const hi = r.charCodeAt(i) - 48;
      let rem = hi - lo + 1;
      const seen = new Uint8Array(10);
      let nextPos = len + 1;
      for (let j = pos; j < len; j++) {
        const d = s.charCodeAt(j) - 48;
        if (d >= lo && d <= hi && !seen[d]) {
          seen[d] = 1;
          rem--;
          if (rem === 0) {
            nextPos = j + 1;
            break;
          }
        }
      }
      if (rem > 0) {
        found = true;
        break;
      }
      pos = nextPos;
    }
    out.push(found ? 'YES' : 'NO');
  }
  console.log(out.join('\n'));
}

solve();
