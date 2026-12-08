const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const n = parseInt(toks[ptr++], 10);
  const m = parseInt(toks[ptr++], 10);
  const a = new Array(n);
  for (let i = 0; i < n; i++) a[i] = parseInt(toks[ptr++], 10);
  const isAuc = new Uint8Array(n);
  for (let i = 0; i < m; i++) isAuc[parseInt(toks[ptr++], 10) - 1] = 1;
  let ans = 0n;
  const auc = [];
  for (let i = 0; i < n; i++) {
    if (isAuc[i]) auc.push(BigInt(a[i]));
    else ans += BigInt(a[i]);
  }
  auc.sort((x, y) => (x > y ? -1 : x < y ? 1 : 0));
  for (let i = 0; i < auc.length; i++) {
    ans += ans > auc[i] ? ans : auc[i];
  }
  console.log(ans.toString());
}

solve();
