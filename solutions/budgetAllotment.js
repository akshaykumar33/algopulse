const fs = require('fs');
const raw = fs.readFileSync(0, 'utf-8').trim();
const tokens = raw ? raw.split(/\s+/) : [];
let ptr = 0;

function solve() {
  if (ptr >= tokens.length) return;
  const t = parseInt(tokens[ptr++], 10);
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const n = parseInt(tokens[ptr++], 10);
    const x = parseInt(tokens[ptr++], 10);
    const def = [];
    let surplus = 0;
    let ans = 0;
    for (let i = 0; i < n; i++) {
      const a = parseInt(tokens[ptr++], 10);
      if (a >= x) {
        ans++;
        surplus += a - x;
      } else {
        def.push(x - a);
      }
    }
    def.sort((u, v) => u - v);
    for (let i = 0; i < def.length; i++) {
      if (surplus >= def[i]) {
        surplus -= def[i];
        ans++;
      } else {
        break;
      }
    }
    out.push(ans);
  }
  console.log(out.join('\n'));
}

solve();
