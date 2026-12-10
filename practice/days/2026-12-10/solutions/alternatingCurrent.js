const fs = require('fs');

function solve() {
  const s = fs.readFileSync(0, 'utf-8').trim();
  const n = s.length;
  const st = new Uint8Array(n);
  let top = 0;
  for (let i = 0; i < n; i++) {
    const c = s.charCodeAt(i);
    if (top > 0 && st[top - 1] === c) {
      top--;
    } else {
      st[top++] = c;
    }
  }
  console.log(top === 0 ? 'Yes' : 'No');
}

solve();
