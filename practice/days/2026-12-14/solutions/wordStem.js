const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

const output = [];

function solve() {
  if (input.length === 0 || input[0] === '') return;
  const T = parseInt(input[ptr++], 10);
  for (let t = 0; t < T; t++) {
    const n = parseInt(input[ptr++], 10);
    const words = new Array(n);
    for (let i = 0; i < n; i++) words[i] = input[ptr++];
    const first = words[0];
    let best = '';
    for (let l = first.length; l >= 1; l--) {
      const cands = [];
      for (let i = 0; i + l <= first.length; i++) {
        const sub = first.slice(i, i + l);
        let ok = true;
        for (let j = 1; j < n; j++) {
          if (!words[j].includes(sub)) {
            ok = false;
            break;
          }
        }
        if (ok) cands.push(sub);
      }
      if (cands.length > 0) {
        cands.sort();
        best = cands[0];
        break;
      }
    }
    output.push(best);
  }
}

solve();
console.log(output.join('\n'));
