const fs = require('fs');

function solve() {
  const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
  if (!tokens.length || !tokens[0]) return;
  let ptr = 0;
  const n = parseInt(tokens[ptr++], 10);
  const a = new Int32Array(n);
  for (let i = 0; i < n; i++) {
    a[i] = parseInt(tokens[ptr++], 10);
  }
  let l = 0;
  let r = n - 1;
  let last = 0;
  const ops = [];
  while (l <= r) {
    const canL = a[l] > last;
    const canR = a[r] > last;
    if (!canL && !canR) break;
    if (canL && !canR) {
      ops.push('L');
      last = a[l++];
    } else if (!canL && canR) {
      ops.push('R');
      last = a[r--];
    } else if (a[l] < a[r]) {
      ops.push('L');
      last = a[l++];
    } else if (a[r] < a[l]) {
      ops.push('R');
      last = a[r--];
    } else {
      let lenL = 1;
      while (l + lenL <= r && a[l + lenL] > a[l + lenL - 1]) lenL++;
      let lenR = 1;
      while (r - lenR >= l && a[r - lenR] > a[r - lenR + 1]) lenR++;
      if (lenL > lenR) {
        for (let i = 0; i < lenL; i++) ops.push('L');
      } else {
        for (let i = 0; i < lenR; i++) ops.push('R');
      }
      break;
    }
  }
  console.log(ops.length + '\n' + ops.join(''));
}

solve();
