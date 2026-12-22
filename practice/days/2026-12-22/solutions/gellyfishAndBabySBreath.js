const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const nextInt = () => parseInt(data[ptr++], 10);

const MOD = 998244353;
const MAXN = 100005;
const pow2 = new Int32Array(MAXN);
pow2[0] = 1;
for (let i = 1; i < MAXN; i++) {
  let v = pow2[i - 1] * 2;
  if (v >= MOD) v -= MOD;
  pow2[i] = v;
}

function solve() {
  if (!data[0]) return;
  const t = nextInt();
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const n = nextInt();
    const p = new Int32Array(n);
    const q = new Int32Array(n);
    for (let i = 0; i < n; i++) p[i] = nextInt();
    for (let i = 0; i < n; i++) q[i] = nextInt();
    const res = new Int32Array(n);
    let idxP = 0;
    let idxQ = 0;
    for (let i = 0; i < n; i++) {
      if (p[i] > p[idxP]) idxP = i;
      if (q[i] > q[idxQ]) idxQ = i;
      let a1 = p[idxP];
      let b1 = q[i - idxP];
      if (a1 < b1) {
        const tmp = a1;
        a1 = b1;
        b1 = tmp;
      }
      let a2 = q[idxQ];
      let b2 = p[i - idxQ];
      if (a2 < b2) {
        const tmp = a2;
        a2 = b2;
        b2 = tmp;
      }
      let sum;
      if (a1 > a2 || (a1 === a2 && b1 >= b2)) {
        sum = pow2[a1] + pow2[b1];
      } else {
        sum = pow2[a2] + pow2[b2];
      }
      if (sum >= MOD) sum -= MOD;
      res[i] = sum;
    }
    out.push(res.join(' '));
  }
  console.log(out.join('\n'));
}

solve();
