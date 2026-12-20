const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const nextInt = () => parseInt(data[ptr++], 10);
const nextStr = () => data[ptr++];

const out = [];

function solve() {
  const t = nextInt();
  for (let tc = 0; tc < t; tc++) {
    const n = nextInt();
    const m = nextInt();
    const k = nextInt();
    const a = new Int32Array(n);
    const b = new Int32Array(m);
    for (let i = 0; i < n; i++) a[i] = nextInt();
    for (let i = 0; i < m; i++) b[i] = nextInt();
    const s = nextStr();

    b.sort();

    const inf = k + 1;
    const firstL = new Int32Array(k + 1);
    const firstR = new Int32Array(k + 1);
    firstL.fill(inf);
    firstR.fill(inf);

    let disp = 0;
    for (let i = 1; i <= k; i++) {
      disp += s.charCodeAt(i - 1) === 76 ? -1 : 1;
      if (disp < 0) {
        const d = -disp;
        if (firstL[d] === inf) firstL[d] = i;
      } else if (disp > 0) {
        if (firstR[disp] === inf) firstR[disp] = i;
      }
    }

    const deaths = new Int32Array(k + 2);
    for (let i = 0; i < n; i++) {
      const pos = a[i];
      let lo = 0;
      let hi = m;
      while (lo < hi) {
        const mid = (lo + hi) >> 1;
        if (b[mid] < pos) lo = mid + 1;
        else hi = mid;
      }
      let dt = inf;
      if (lo > 0) {
        const dL = pos - b[lo - 1];
        if (dL <= k && firstL[dL] < dt) dt = firstL[dL];
      }
      if (lo < m) {
        const dR = b[lo] - pos;
        if (dR <= k && firstR[dR] < dt) dt = firstR[dR];
      }
      if (dt <= k) deaths[dt]++;
    }

    const res = new Array(k);
    let alive = n;
    for (let i = 1; i <= k; i++) {
      alive -= deaths[i];
      res[i - 1] = alive;
    }
    out.push(res.join(' '));
  }
}

solve();
console.log(out.join('\n'));
