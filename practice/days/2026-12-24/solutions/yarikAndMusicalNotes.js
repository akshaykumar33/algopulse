const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let idx = 0;
const nextInt = () => Number(data[idx++]);
const out = [];

const t = nextInt();
for (let tc = 0; tc < t; tc++) {
  const n = nextInt();
  const a = new Int32Array(n);
  let c1 = 0;
  let c2 = 0;
  for (let i = 0; i < n; i++) {
    const v = nextInt();
    a[i] = v;
    if (v === 1) c1++;
    else if (v === 2) c2++;
  }
  a.sort();
  let ans = c1 * c2;
  let i = 0;
  while (i < n) {
    let j = i + 1;
    while (j < n && a[j] === a[i]) j++;
    const c = j - i;
    ans += (c * (c - 1)) / 2;
    i = j;
  }
  out.push(ans);
}

console.log(out.join('\n'));
