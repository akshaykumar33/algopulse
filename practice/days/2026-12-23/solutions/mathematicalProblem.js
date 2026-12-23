const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = Number(data[ptr++]);
const out = [];

for (let tc = 0; tc < t; tc++) {
  const n = Number(data[ptr++]);
  const s = data[ptr++];
  let ans = Infinity;
  for (let i = 0; i < n - 1; i++) {
    let hasZero = false;
    let sum = 0;
    let hasTwo = false;
    for (let j = 0; j < n; j++) {
      let val;
      if (j === i) {
        val = (s.charCodeAt(j) - 48) * 10 + (s.charCodeAt(j + 1) - 48);
        j++;
      } else {
        val = s.charCodeAt(j) - 48;
      }
      if (val === 0) hasZero = true;
      else if (val >= 2) {
        sum += val;
        hasTwo = true;
      }
    }
    const cur = hasZero ? 0 : (hasTwo ? sum : 1);
    if (cur < ans) ans = cur;
  }
  out.push(ans);
}

console.log(out.join('\n'));
