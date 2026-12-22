const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const nextInt = () => parseInt(data[ptr++], 10);

function solve() {
  if (!data[0]) return;
  const t = nextInt();
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const n = nextInt();
    nextInt();
    const a = new Float64Array(n);
    const b = new Float64Array(n);
    for (let i = 0; i < n; i++) a[i] = nextInt();
    for (let i = 0; i < n; i++) b[i] = nextInt();
    const segs = new Array(n);
    let base = 0;
    for (let i = 0; i < n; i++) {
      let l = a[i];
      let r = b[i];
      if (l > r) {
        const tmp = l;
        l = r;
        r = tmp;
      }
      base += r - l;
      segs[i] = [l, r];
    }
    segs.sort((x, y) => x[0] - y[0] || x[1] - y[1]);
    let maxR = segs[0][1];
    let minGap = Infinity;
    for (let i = 1; i < n; i++) {
      const l = segs[i][0];
      const r = segs[i][1];
      if (l <= maxR) {
        minGap = 0;
        break;
      }
      const gap = l - maxR;
      if (gap < minGap) minGap = gap;
      if (r > maxR) maxR = r;
    }
    out.push(String(base + 2 * minGap));
  }
  console.log(out.join('\n'));
}

solve();
