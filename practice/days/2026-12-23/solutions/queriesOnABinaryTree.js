const fs = require('fs');
const data = fs.readFileSync(0, 'utf8');
let idx = 0;
const len = data.length;

function nextInt() {
  while (idx < len && data.charCodeAt(idx) <= 32) idx++;
  let num = 0;
  while (idx < len) {
    const c = data.charCodeAt(idx);
    if (c <= 32) break;
    num = num * 10 + (c - 48);
    idx++;
  }
  return num;
}

function solve() {
  const Q = nextInt();
  const out = [];
  for (let qi = 0; qi < Q; qi++) {
    const n = nextInt();
    const u = nextInt();
    const v = nextInt();
    let a = u;
    let b = v;
    let du = 0;
    let dv = 0;
    while (a !== b) {
      if (a > b) {
        a = Math.floor(a / 2);
        du++;
      } else {
        b = Math.floor(b / 2);
        dv++;
      }
    }
    const lca = a;
    const pu = 2 ** du;
    const pv = 2 ** dv;
    const offU = u - lca * pu;
    const offV = v - lca * pv;
    const limU = Math.floor((n - offU) / pu);
    const limV = Math.floor((n - offV) / pv);
    out.push(limU < limV ? limU : limV);
  }
  console.log(out.join('\n'));
}

solve();
