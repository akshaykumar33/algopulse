const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = +data[ptr++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = +data[ptr++];
  if (n === 1) { out.push('a'); continue; }
  if (n === 2) { out.push('ab'); continue; }
  let k = 2;
  while (n % k === 0) k++;
  let base = '';
  for (let i = 0; i < k; i++) base += String.fromCharCode(97 + i);
  const full = Math.floor(n / k);
  const rem = n % k;
  out.push(base.repeat(full) + base.slice(0, rem));
}
console.log(out.join('\n'));
