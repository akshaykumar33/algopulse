const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = +data[ptr++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = +data[ptr++];
  const u = +data[ptr++];
  const d = +data[ptr++];
  const h = new Int32Array(n);
  for (let i = 0; i < n; i++) h[i] = +data[ptr++];
  let para = true;
  let pos = 1;
  for (let i = 0; i < n - 1; i++) {
    const cur = h[i];
    const nxt = h[i + 1];
    if (nxt > cur) {
      if (nxt - cur <= u) pos++;
      else break;
    } else if (nxt < cur) {
      if (cur - nxt <= d) pos++;
      else if (para) { para = false; pos++; }
      else break;
    } else {
      pos++;
    }
  }
  out.push(pos);
}
console.log(out.join('\n'));
