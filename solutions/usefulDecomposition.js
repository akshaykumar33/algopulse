const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const n = parseInt(toks[ptr++], 10);
  const deg = new Int32Array(n + 1);
  for (let i = 0; i < n - 1; i++) {
    const u = parseInt(toks[ptr++], 10);
    const v = parseInt(toks[ptr++], 10);
    deg[u]++;
    deg[v]++;
  }
  let hub = -1;
  let hubs = 0;
  const leaves = [];
  for (let i = 1; i <= n; i++) {
    if (deg[i] >= 3) {
      hub = i;
      hubs++;
    } else if (deg[i] === 1) {
      leaves.push(i);
    }
  }
  if (hubs > 1) {
    console.log('No');
    return;
  }
  if (hubs === 0) {
    console.log('Yes\n1\n' + leaves[0] + ' ' + leaves[1]);
    return;
  }
  const out = ['Yes', String(leaves.length)];
  for (let i = 0; i < leaves.length; i++) out.push(hub + ' ' + leaves[i]);
  console.log(out.join('\n'));
}

solve();
