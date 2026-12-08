const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = +data[ptr++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const cost = new Int32Array(26);
  for (let i = 0; i < 26; i++) cost[i] = +data[ptr++];
  const s = data[ptr++];
  const seen = new Uint8Array(26);
  for (let i = 0; i < s.length; i++) seen[s.charCodeAt(i) - 97] = 1;
  let ans = 0;
  for (let i = 0; i < 26; i++) {
    if (!seen[i]) ans += cost[i];
  }
  out.push(ans);
}
console.log(out.join('\n'));
