const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let idx = 0;
const nextInt = () => Number(data[idx++]);
const out = [];

const FULL = (1 << 30) - 1;
const t = nextInt();
for (let tc = 0; tc < t; tc++) {
  const n = nextInt();
  const mat = new Array(n);
  for (let i = 0; i < n; i++) {
    const row = new Int32Array(n);
    for (let j = 0; j < n; j++) row[j] = nextInt();
    mat[i] = row;
  }
  const a = new Int32Array(n);
  if (n === 1) {
    a[0] = 0;
  } else {
    for (let i = 0; i < n; i++) {
      let val = FULL;
      const row = mat[i];
      for (let j = 0; j < n; j++) {
        if (i !== j) val &= row[j];
      }
      a[i] = val;
    }
  }
  let ok = true;
  for (let i = 0; i < n && ok; i++) {
    const row = mat[i];
    const ai = a[i];
    for (let j = i + 1; j < n; j++) {
      if ((ai | a[j]) !== row[j]) {
        ok = false;
        break;
      }
    }
  }
  if (!ok) {
    out.push('NO');
  } else {
    out.push('YES');
    out.push(Array.from(a).join(' '));
  }
}

console.log(out.join('\n'));
