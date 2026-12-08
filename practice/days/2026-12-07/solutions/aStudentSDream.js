const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
const al = +data[0];
const ar = +data[1];
const bl = +data[2];
const br = +data[3];
function fit(g, b) {
  return b >= g - 1 && b <= 2 * g + 2;
}
console.log(fit(al, br) || fit(ar, bl) ? 'YES' : 'NO');
