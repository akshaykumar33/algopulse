const fs = require('fs');

function solve() {
  const buf = fs.readFileSync(0);
  const len = buf.length;
  let pos = 0;

  function nextInt() {
    while (pos < len && buf[pos] <= 32) pos++;
    let v = 0;
    while (pos < len && buf[pos] > 32) {
      v = v * 10 + (buf[pos] - 48);
      pos++;
    }
    return v;
  }

  function nextSlice() {
    while (pos < len && buf[pos] <= 32) pos++;
    const start = pos;
    while (pos < len && buf[pos] > 32) pos++;
    return [start, pos];
  }

  while (pos < len && buf[pos] <= 32) pos++;
  if (pos >= len) return;
  const T = nextInt();
  const out = [];
  for (let t = 0; t < T; t++) {
    const [sStart, sEnd] = nextSlice();
    const n = sEnd - sStart;
    const ans = new Int32Array(n + 2).fill(-1);
    const stk = new Int32Array(n);
    let top = 0;
    for (let i = 0; i < n; i++) {
      if (buf[sStart + i] === 40) {
        stk[top++] = i;
      } else if (top > 0) {
        const openIdx = stk[--top];
        ans[openIdx + 1] = i + 1;
      }
    }
    let lastAns = -1;
    for (let i = n; i >= 1; i--) {
      if (buf[sStart + i - 1] === 41) ans[i] = lastAns;
      else lastAns = ans[i];
    }
    const q = nextInt();
    for (let i = 0; i < q; i++) {
      out.push(ans[nextInt()]);
    }
  }
  console.log(out.join('\n'));
}

solve();
