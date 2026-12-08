const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = +data[ptr++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = +data[ptr++];
  const s = data[ptr++];
  const x = +data[ptr++];
  const y = +data[ptr++];
  const cN_E = Math.min(x, 3 * y);
  const cS_E = Math.min(3 * x, y);
  const cFlip = Math.min(2 * x, 2 * y);
  const cN_W = cS_E;
  const cS_W = cN_E;
  let totW = 0;
  for (let i = 0; i < n; i++) {
    const ch = s[i];
    if (ch === 'N') totW += cN_W;
    else if (ch === 'S') totW += cS_W;
    else if (ch === 'E') totW += cFlip;
  }
  let best = totW;
  let prefE = 0;
  let suffW = totW;
  for (let i = 0; i < n; i++) {
    const ch = s[i];
    if (ch === 'N') { prefE += cN_E; suffW -= cN_W; }
    else if (ch === 'S') { prefE += cS_E; suffW -= cS_W; }
    else if (ch === 'W') { prefE += cFlip; }
    else { suffW -= cFlip; }
    if (prefE + suffW < best) best = prefE + suffW;
  }
  out.push(best);
}
console.log(out.join('\n'));
