const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;

function nextInt() {
  return parseInt(data[ptr++], 10);
}

const out = [];

function solve() {
  const T = nextInt();
  for (let tc = 0; tc < T; tc++) {
    const n = nextInt();
    const a = new Array(n);
    for (let i = 0; i < n; i++) a[i] = nextInt();
    a.sort((x, y) => x - y);

    let mex = 0;
    for (let i = 0; i < n; i++) {
      if (a[i] === mex) mex++;
      else if (a[i] > mex) break;
    }

    if (mex === 0) {
      out.push(a[0] - 1);
      continue;
    }
    if (mex === 1) {
      out.push(-1);
      continue;
    }

    let ans = 0;
    let runStart = a[0];
    let runEnd = a[0];
    for (let i = 1; i < n; i++) {
      if (a[i] === runEnd) continue;
      if (a[i] === runEnd + 1) {
        runEnd = a[i];
      } else {
        if (runEnd >= mex && runEnd - runStart + 1 >= mex - 1) ans++;
        runStart = a[i];
        runEnd = a[i];
      }
    }
    if (runEnd >= mex && runEnd - runStart + 1 >= mex - 1) ans++;
    out.push(ans);
  }
}

solve();
console.log(out.join('\n'));
