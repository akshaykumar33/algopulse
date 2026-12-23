const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const nextInt = () => Number(data[ptr++]);
const nextStr = () => data[ptr++];

function check(s, n, d, start) {
  let diff = 0;
  for (let i = 0; i < n; i++) {
    if (s.charCodeAt(i) !== s.charCodeAt(start + (i % d))) {
      diff++;
      if (diff > 1) return false;
    }
  }
  return true;
}

const out = [];
function solve() {
  const t = nextInt();
  for (let tc = 0; tc < t; tc++) {
    const n = nextInt();
    const s = nextStr();
    const divs = [];
    for (let i = 1; i * i <= n; i++) {
      if (n % i === 0) {
        divs.push(i);
        if (i * i !== n) divs.push(n / i);
      }
    }
    divs.sort((a, b) => a - b);
    let ans = n;
    for (let i = 0; i < divs.length; i++) {
      const d = divs[i];
      if (d === n) {
        ans = n;
        break;
      }
      if (check(s, n, d, 0) || check(s, n, d, d)) {
        ans = d;
        break;
      }
    }
    out.push(ans);
  }
}

solve();
console.log(out.join('\n'));
