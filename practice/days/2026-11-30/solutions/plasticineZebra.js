const fs = require('fs');

function solve() {
  const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
  if (!input || input.length < 1) return;
  const s = input[0];
  const n = s.length;

  const ss = s + s;
  let maxLen = 1;
  let curLen = 1;

  for (let i = 1; i < ss.length; i++) {
    if (ss[i] !== ss[i - 1]) {
      curLen++;
      if (curLen > maxLen) maxLen = curLen;
    } else {
      curLen = 1;
    }
  }

  console.log(Math.min(n, maxLen));
}

solve();
