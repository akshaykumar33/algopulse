const fs = require('fs');

function solve() {
  const input = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
  if (input.length === 1 && input[0] === '') return;
  let ptr = 0;
  const n = parseInt(input[ptr++], 10);
  const arr = new Int32Array(n);
  for (let i = 0; i < n; i++) {
    arr[i] = parseInt(input[ptr++], 10);
  }
  const cnt = new Int32Array(n + 1);
  const ans = new Int32Array(n + 1);
  for (let l = 0; l < n; l++) {
    cnt.fill(0);
    let best = 0;
    let bestCnt = 0;
    for (let r = l; r < n; r++) {
      const c = arr[r];
      const v = ++cnt[c];
      if (v > bestCnt || (v === bestCnt && c < best)) {
        bestCnt = v;
        best = c;
      }
      ans[best]++;
    }
  }
  console.log(ans.subarray(1).join(' '));
}

solve();
