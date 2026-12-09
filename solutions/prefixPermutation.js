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
    if (n === 1) {
      out.push('1');
    } else if (n % 2 !== 0) {
      out.push('-1');
    } else {
      const arr = new Array(n);
      for (let i = 0; i < n; i += 2) {
        arr[i] = i + 2;
        arr[i + 1] = i + 1;
      }
      out.push(arr.join(' '));
    }
  }
  console.log(out.join('\n'));
}

solve();
