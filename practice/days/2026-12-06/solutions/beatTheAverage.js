const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = +data[ptr++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = +data[ptr++];
  const m = +data[ptr++];
  const x = +data[ptr++];
  if (x === m) out.push(0);
  else out.push(Math.floor((n * x) / (x + 1)));
}
console.log(out.join('\n'));
