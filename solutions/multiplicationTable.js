const fs = require('fs');
const k = +fs.readFileSync(0, 'utf8').trim();
const out = [];
for (let i = 1; i < k; i++) {
  const row = [];
  for (let j = 1; j < k; j++) row.push((i * j).toString(k));
  out.push(row.join(' '));
}
console.log(out.join('\n'));
