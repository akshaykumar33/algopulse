const fs = require('fs');

function solve() {
  const s = fs.readFileSync(0, 'utf-8').trim();
  if (!s) return;
  const st = [];
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (st.length > 0 && st[st.length - 1] === c) st.pop();
    else st.push(c);
  }
  console.log(st.join(''));
}

solve();
