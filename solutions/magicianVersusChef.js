const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = +data[ptr++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  ptr++;
  let x = +data[ptr++];
  const s = +data[ptr++];
  for (let i = 0; i < s; i++) {
    const a = +data[ptr++];
    const b = +data[ptr++];
    if (a === x) x = b;
    else if (b === x) x = a;
  }
  out.push(x);
}
console.log(out.join('\n'));
