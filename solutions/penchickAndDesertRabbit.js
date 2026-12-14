const fs = require('fs');

function solve() {
  const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
  if (!tokens[0]) return;
  let ptr = 0;
  const t = parseInt(tokens[ptr++], 10);
  const out = [];

  for (let tc = 0; tc < t; tc++) {
    const n = parseInt(tokens[ptr++], 10);
    const a = new Int32Array(n);
    const prefMax = new Int32Array(n);
    const sufMin = new Int32Array(n);
    const ans = new Int32Array(n);

    let mx = 0;
    for (let i = 0; i < n; i++) {
      const v = parseInt(tokens[ptr++], 10);
      a[i] = v;
      if (v > mx) mx = v;
      prefMax[i] = mx;
    }

    let mn = n + 1;
    for (let i = n - 1; i >= 0; i--) {
      if (a[i] < mn) mn = a[i];
      sufMin[i] = mn;
    }

    ans[n - 1] = prefMax[n - 1];
    for (let i = n - 2; i >= 0; i--) {
      ans[i] = prefMax[i] <= sufMin[i + 1] ? prefMax[i] : ans[i + 1];
    }

    out.push(ans.join(' '));
  }

  console.log(out.join('\n'));
}

solve();
