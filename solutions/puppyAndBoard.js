const fs = require('fs');
const input = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;

const out = [];
const T = Number(input[ptr++]);

for (let t = 0; t < T; t++) {
  const n = Number(input[ptr++]);
  const m = Number(input[ptr++]);
  out.push((((n - 1) % 4) ^ ((m - 1) % 3)) !== 0 ? 'Tuzik' : 'Vanya');
}

console.log(out.join('\n'));
