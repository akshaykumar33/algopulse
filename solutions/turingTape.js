const fs = require('fs');
const raw = fs.readFileSync(0, 'utf8').replace(/[\r\n]+$/, '');
function rev8(x) {
  let r = 0;
  for (let b = 0; b < 8; b++) {
    r = (r << 1) | ((x >> b) & 1);
  }
  return r;
}
const out = new Array(raw.length);
let prev = 0;
for (let i = 0; i < raw.length; i++) {
  const cur = rev8(raw.charCodeAt(i));
  out[i] = (prev - cur + 256) & 255;
  prev = cur;
}
console.log(out.join('\n'));
