const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const nextInt = () => Number(data[ptr++]);
const nextStr = () => data[ptr++];

const out = [];
function solve() {
  const t = nextInt();
  for (let tc = 0; tc < t; tc++) {
    const n = nextInt();
    const k = nextInt();
    const m = nextInt();
    const s = nextStr();
    const full = (1 << k) - 1;
    let mask = 0;
    let res = '';
    for (let i = 0; i < m; i++) {
      mask |= 1 << (s.charCodeAt(i) - 97);
      if (mask === full) {
        res += s[i];
        mask = 0;
      }
    }
    if (res.length >= n) {
      out.push('YES');
    } else {
      let missing = 'a';
      for (let c = 0; c < k; c++) {
        if ((mask & (1 << c)) === 0) {
          missing = String.fromCharCode(97 + c);
          break;
        }
      }
      out.push('NO');
      out.push(res + missing.repeat(n - res.length));
    }
  }
}

solve();
console.log(out.join('\n'));
