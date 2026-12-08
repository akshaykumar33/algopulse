const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = +data[ptr++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = +data[ptr++];
  const s = data[ptr++];
  let has1 = false;
  let adj = false;
  for (let i = 0; i < n; i++) {
    if (s[i] === '1') {
      has1 = true;
      if (i + 1 < n && s[i + 1] === '1') adj = true;
    }
  }
  out.push(!has1 ? 0 : (adj ? 2 : 1));
}
console.log(out.join('\n'));
