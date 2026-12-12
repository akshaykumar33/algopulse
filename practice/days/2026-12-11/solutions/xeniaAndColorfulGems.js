const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let inputIndex = 0;

const readInt = () => parseInt(input[inputIndex++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function best(a, b, c, ans) {
  let ia = 0;
  let ic = 0;
  const na = a.length;
  const nb = b.length;
  const nc = c.length;
  for (let ib = 0; ib < nb; ib++) {
    const y = b[ib];
    while (ia + 1 < na && a[ia + 1] <= y) ia++;
    while (ic < nc && c[ic] < y) ic++;
    if (a[ia] <= y && ic < nc) {
      const dx = BigInt(y - a[ia]);
      const dy = BigInt(c[ic] - y);
      const dz = BigInt(c[ic] - a[ia]);
      const val = dx * dx + dy * dy + dz * dz;
      if (val < ans) ans = val;
    }
  }
  return ans;
}

function solve() {
  const t = readInt();
  for (let tc = 0; tc < t; tc++) {
    const nr = readInt();
    const ng = readInt();
    const nb = readInt();
    const r = new Int32Array(nr);
    const g = new Int32Array(ng);
    const b = new Int32Array(nb);
    for (let i = 0; i < nr; i++) r[i] = readInt();
    for (let i = 0; i < ng; i++) g[i] = readInt();
    for (let i = 0; i < nb; i++) b[i] = readInt();
    r.sort();
    g.sort();
    b.sort();

    let ans = 9000000000000000000n;
    ans = best(r, g, b, ans);
    ans = best(r, b, g, ans);
    ans = best(g, r, b, ans);
    ans = best(g, b, r, ans);
    ans = best(b, r, g, ans);
    ans = best(b, g, r, ans);
    print(ans.toString());
  }
}

solve();
printAll();
