const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = +data[ptr++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = +data[ptr++];
  const k = +data[ptr++];
  const s = data[ptr++];
  let closeTot = 0;
  for (let i = 0; i < n; i++) if (s[i] === ')') closeTot++;
  let openL = 0;
  let closeR = closeTot;
  let bestM = 0;
  let bestSum = closeR;
  for (let i = 0; i < n; i++) {
    if (s[i] === '(') openL++;
    else closeR--;
    if (openL + closeR < bestSum) {
      bestSum = openL + closeR;
      bestM = i + 1;
    }
  }
  const ans = new Uint8Array(n);
  let rem = k;
  for (let i = 0; i < bestM && rem > 0; i++) {
    if (s[i] === '(') { ans[i] = 1; rem--; }
  }
  for (let i = bestM; i < n && rem > 0; i++) {
    if (s[i] === ')') { ans[i] = 1; rem--; }
  }
  out.push(ans.join(''));
}
console.log(out.join('\n'));
