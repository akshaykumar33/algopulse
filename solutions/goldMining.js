const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = +data[ptr++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = +data[ptr++];
  let chef = 0, chefu = 0;
  for (let i = 0; i < n; i++) {
    const g = +data[ptr++];
    const a = +data[ptr++];
    const b = +data[ptr++];
    chef += (g * b) / (a + b);
    chefu += (g * a) / (a + b);
  }
  out.push(chef.toFixed(10) + ' ' + chefu.toFixed(10));
}
console.log(out.join('\n'));
