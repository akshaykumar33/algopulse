const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  const t = +data[ptr++];
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const a1 = +data[ptr++];
    const a2 = +data[ptr++];
    const a3 = +data[ptr++];
    const a4 = +data[ptr++];
    if (a1 === 0) {
      out.push(1);
    } else {
      const paired = a2 < a3 ? a2 : a3;
      const diff = a2 > a3 ? a2 - a3 : a3 - a2;
      const rem = diff + a4;
      const tail = rem < a1 + 1 ? rem : a1 + 1;
      out.push(a1 + 2 * paired + tail);
    }
  }
  console.log(out.join('\n'));
}

solve();
