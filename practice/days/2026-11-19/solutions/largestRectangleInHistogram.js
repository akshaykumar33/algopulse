function largestRectangleArea(n, a) {
  let maxArea = 0;
  const st = [];
  for (let i = 0; i <= n; i++) {
    const curH = i === n ? 0 : a[i];
    while (st.length > 0 && a[st[st.length - 1]] > curH) {
      const h = a[st.pop()];
      const w = st.length === 0 ? i : i - st[st.length - 1] - 1;
      const area = h * w;
      if (area > maxArea) maxArea = area;
    }
    st.push(i);
  }
  return maxArea;
}

if (require.main === module) {
  const fs = require('fs');
  const tok = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
  if (tok.length && tok[0]) {
    let ptr = 0;
    const T = parseInt(tok[ptr++], 10);
    const out = [];
    for (let tc = 0; tc < T; tc++) {
      const n = parseInt(tok[ptr++], 10);
      const a = new Array(n);
      for (let i = 0; i < n; i++) a[i] = parseInt(tok[ptr++], 10);
      out.push(largestRectangleArea(n, a));
    }
    console.log(out.join('\n'));
  }
}
