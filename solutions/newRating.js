'use strict';
const fs = require('fs');
const data = fs.readFileSync(0, 'utf8');
let p = 0;
const len = data.length;
const readInt = () => {
  while (p < len && data.charCodeAt(p) <= 32) p++;
  let res = 0;
  while (p < len && data.charCodeAt(p) > 32) {
    res = res * 10 + (data.charCodeAt(p++) - 48);
  }
  return res;
};
const upd = (x, a) => (a > x ? x + 1 : a < x ? x - 1 : x);
const out = [];
function solve() {
  const T = readInt();
  const NEG = -1e9;
  for (let t = 0; t < T; t++) {
    const n = readInt();
    let dp0 = 0;
    let dp1 = NEG;
    let dp2 = NEG;
    for (let i = 0; i < n; i++) {
      const a = readInt();
      const c1 = dp1 === NEG ? NEG : upd(dp1, a);
      const c2 = dp2 === NEG ? NEG : upd(dp2, a);
      const ndp2 = c1 > c2 ? c1 : c2;
      const ndp1 = dp0 > dp1 ? dp0 : dp1;
      const ndp0 = upd(dp0, a);
      dp0 = ndp0;
      dp1 = ndp1;
      dp2 = ndp2;
    }
    out.push(dp1 > dp2 ? dp1 : dp2);
  }
}
solve();
console.log(out.join('\n'));
