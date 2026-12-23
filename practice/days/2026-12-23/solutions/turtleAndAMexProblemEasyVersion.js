const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = Number(data[ptr++]);
const out = [];
const seen = new Int32Array(200010);
let timer = 1;

for (let tc = 0; tc < t; tc++) {
  const n = Number(data[ptr++]);
  const m = BigInt(data[ptr++]);
  let maxM2 = 0;
  for (let i = 0; i < n; i++) {
    const l = Number(data[ptr++]);
    timer++;
    const lim = l + 2;
    for (let j = 0; j < l; j++) {
      const v = Number(data[ptr++]);
      if (v <= lim) seen[v] = timer;
    }
    let miss = 0;
    let x = 0;
    while (true) {
      if (seen[x] !== timer) {
        miss++;
        if (miss === 2) {
          if (x > maxM2) maxM2 = x;
          break;
        }
      }
      x++;
    }
  }
  const k = BigInt(maxM2);
  let ans;
  if (m <= k) {
    ans = (m + 1n) * k;
  } else {
    const cnt = m - k;
    ans = (k + 1n) * k + (k + 1n + m) * cnt / 2n;
  }
  out.push(ans.toString());
}

console.log(out.join('\n'));
