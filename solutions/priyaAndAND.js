const fs = require('fs');

function solve() {
  const buf = fs.readFileSync(0, 'utf8');
  const len = buf.length;
  let pos = 0;

  function nextInt() {
    while (pos < len && buf.charCodeAt(pos) <= 32) pos++;
    if (pos >= len) return null;
    let res = 0;
    while (pos < len && buf.charCodeAt(pos) > 32) {
      res = res * 10 + (buf.charCodeAt(pos) - 48);
      pos++;
    }
    return res;
  }

  const t = nextInt();
  if (t === null) return;
  const out = [];

  for (let tc = 0; tc < t; tc++) {
    const n = nextInt();
    const arr = new Int32Array(n);
    for (let i = 0; i < n; i++) {
      arr[i] = nextInt();
    }
    let ans = 0;
    for (let i = 0; i < n; i++) {
      const ai = arr[i];
      for (let j = i + 1; j < n; j++) {
        if ((ai & arr[j]) === ai) ans++;
      }
    }
    out.push(ans);
  }

  console.log(out.join('\n'));
}

solve();
