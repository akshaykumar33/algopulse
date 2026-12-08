const fs = require('fs');

function solve() {
  const s = fs.readFileSync(0, 'utf-8').trim();
  if (!s) return;
  let lastHash = -1;
  let hashCnt = 0;
  let open = 0;
  let close = 0;
  for (let i = 0; i < s.length; i++) {
    if (s[i] === '(') open++;
    else if (s[i] === ')') close++;
    else {
      lastHash = i;
      hashCnt++;
    }
  }
  const extra = open - close - hashCnt;
  if (extra < 0) {
    console.log(-1);
    return;
  }
  let bal = 0;
  const out = [];
  for (let i = 0; i < s.length; i++) {
    if (s[i] === '(') {
      bal++;
    } else if (s[i] === ')') {
      bal--;
    } else {
      const add = i === lastHash ? 1 + extra : 1;
      bal -= add;
      out.push(add);
    }
    if (bal < 0) {
      console.log(-1);
      return;
    }
  }
  console.log(out.join('\n'));
}

solve();
