const fs = require('fs');
const buf = fs.readFileSync(0);
let pos = 0;
const len = buf.length;
function readInt() {
  while (pos < len && buf[pos] <= 32) pos++;
  let num = 0;
  while (pos < len && buf[pos] >= 48 && buf[pos] <= 57) {
    num = num * 10 + (buf[pos++] - 48);
  }
  return num;
}

function solve() {
  const n = readInt();
  const m = readInt();
  const k = readInt();
  const stride = m + 1;
  const bad = new Uint8Array((n + 1) * stride);
  for (let i = 0; i < k; i++) {
    const x = readInt();
    const y = readInt();
    bad[x * stride + y] = 1;
  }

  const h = new Int32Array(m + 2);
  const st = new Int32Array(m + 2);
  const dpStride = n + 2;
  const dp = new Int32Array((n + 2) * dpStride);

  for (let r = 1; r <= n; r++) {
    const rowOff = r * stride;
    for (let c = 1; c <= m; c++) {
      h[c] = bad[rowOff + c] ? 0 : h[c] + 1;
    }
    h[m + 1] = 0;
    let top = 0;
    st[0] = 0;
    for (let c = 1; c <= m + 1; c++) {
      while (top > 0 && h[st[top]] >= h[c]) {
        const curH = h[st[top--]];
        if (curH > 0) {
          const w = c - st[top] - 1;
          const t = r - curH + 1;
          const idx = t * dpStride + r;
          if (w > dp[idx]) dp[idx] = w;
        }
      }
      st[++top] = c;
    }
    for (let t = 2; t <= r; t++) {
      const idx = t * dpStride + r;
      const prev = (t - 1) * dpStride + r;
      if (dp[prev] > dp[idx]) dp[idx] = dp[prev];
    }
    for (let t = 1; t <= r; t++) {
      const idx = t * dpStride + r;
      dp[idx] = dp[idx] * (r - t + 1);
    }
  }

  for (let d = 1; d < n; d++) {
    for (let l = 1; l + d <= n; l++) {
      const r = l + d;
      const idx = l * dpStride + r;
      const v1 = dp[(l + 1) * dpStride + r];
      const v2 = dp[l * dpStride + r - 1];
      let mx = dp[idx];
      if (v1 > mx) mx = v1;
      if (v2 > mx) mx = v2;
      dp[idx] = mx;
    }
  }

  const q = readInt();
  const out = new Array(q);
  for (let i = 0; i < q; i++) {
    const l = readInt();
    const r = readInt();
    out[i] = dp[l * dpStride + r];
  }
  console.log(out.join('\n'));
}

solve();
