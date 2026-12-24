const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let idx = 0;
const nextInt = () => Number(data[idx++]);
const out = [];

const t = nextInt();
for (let tc = 0; tc < t; tc++) {
  const n = nextInt();
  const pref = new Float64Array(n + 1);
  let sum = 0;
  for (let i = 1; i <= n; i++) {
    const v = nextInt();
    sum += i & 1 ? v : -v;
    pref[i] = sum;
  }
  pref.sort();
  let ok = false;
  for (let i = 1; i <= n; i++) {
    if (pref[i] === pref[i - 1]) {
      ok = true;
      break;
    }
  }
  out.push(ok ? 'YES' : 'NO');
}

console.log(out.join('\n'));
