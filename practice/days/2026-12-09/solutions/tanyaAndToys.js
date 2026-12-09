const fs = require('fs');

function solve() {
  const buf = fs.readFileSync(0);
  let pos = 0;
  const len = buf.length;
  function nextInt() {
    while (pos < len && buf[pos] <= 32) pos++;
    if (pos >= len) return null;
    let res = 0;
    while (pos < len && buf[pos] > 32) {
      res = res * 10 + (buf[pos] - 48);
      pos++;
    }
    return res;
  }
  const n = nextInt();
  if (n === null) return;
  const m = nextInt();
  const a = new Int32Array(n);
  for (let i = 0; i < n; i++) a[i] = nextInt();
  a.sort();
  let j = 0;
  let rem = m;
  let x = 1;
  const ans = [];
  while (x <= rem) {
    while (j < n && a[j] < x) j++;
    if (j < n && a[j] === x) {
      j++;
    } else {
      rem -= x;
      ans.push(x);
    }
    x++;
  }
  console.log(ans.length + '\n' + ans.join(' '));
}

solve();
