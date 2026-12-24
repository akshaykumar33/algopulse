const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let idx = 0;
const nextInt = () => Number(data[idx++]);
const out = [];

const t = nextInt();
for (let tc = 0; tc < t; tc++) {
  const n = nextInt();
  let x = Infinity;
  let y = Infinity;
  let ans = 0;
  for (let i = 0; i < n; i++) {
    const v = nextInt();
    if (x > y) {
      const tmp = x;
      x = y;
      y = tmp;
    }
    if (v <= x) {
      x = v;
    } else if (v <= y) {
      y = v;
    } else {
      x = v;
      ans++;
    }
  }
  out.push(ans);
}

console.log(out.join('\n'));
