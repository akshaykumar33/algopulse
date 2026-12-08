const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = +data[ptr++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = +data[ptr++];
  const seen = new Set();
  for (let i = 0; i < n; i++) seen.add(+data[ptr++]);
  out.push(seen.size === n ? 'prekrasnyy' : 'ne krasivo');
}
console.log(out.join('\n'));
