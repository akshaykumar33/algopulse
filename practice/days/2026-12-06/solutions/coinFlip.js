const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = +data[ptr++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const g = +data[ptr++];
  for (let i = 0; i < g; i++) {
    const ini = +data[ptr++];
    const n = +data[ptr++];
    const q = +data[ptr++];
    if ((n & 1) === 0 || ini === q) out.push(Math.floor(n / 2));
    else out.push(Math.ceil(n / 2));
  }
}
console.log(out.join('\n'));
