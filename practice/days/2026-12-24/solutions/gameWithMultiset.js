const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let idx = 0;
const nextInt = () => Number(data[idx++]);
const out = [];

const m = nextInt();
const cnt = new Int32Array(30);
for (let i = 0; i < m; i++) {
  const type = nextInt();
  let v = nextInt();
  if (type === 1) {
    cnt[v]++;
  } else {
    for (let b = 29; b >= 0; b--) {
      const p = 1 << b;
      const take = Math.min(cnt[b], Math.floor(v / p));
      v -= take * p;
    }
    out.push(v === 0 ? 'YES' : 'NO');
  }
}

console.log(out.join('\n'));
