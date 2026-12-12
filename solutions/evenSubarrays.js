const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

const readInt = () => parseInt(input[ptr++], 10);

function solve() {
  const MAXM = 524288;
  const sq = [];
  for (let i = 0; i * i < MAXM; i++) sq.push(i * i);
  sq.push(MAXM);
  const cnt = new Int32Array(MAXM);

  const t = readInt();
  const out = new Array(t);
  for (let tc = 0; tc < t; tc++) {
    const n = readInt();
    let m = 1;
    while (m <= n) m <<= 1;
    cnt.fill(0, 0, m);
    cnt[0] = 1;
    let lim = 0;
    while (sq[lim] < m) lim++;
    let px = 0;
    let bad = 0;
    for (let i = 0; i < n; i++) {
      px ^= readInt();
      for (let j = 0; j < lim; j++) {
        bad += cnt[px ^ sq[j]];
      }
      cnt[px]++;
    }
    out[tc] = (n * (n + 1)) / 2 - bad;
  }
  console.log(out.join('\n'));
}

solve();
