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
  let a = nextInt();
  let b = nextInt();
  let c = 0;
  let ans = 0;
  for (let i = 0; i < n; i++) {
    const x = nextInt();
    if (x === 1) {
      if (a > 0) {
        a--;
      } else if (b > 0) {
        b--;
        c++;
      } else if (c > 0) {
        c--;
      } else {
        ans++;
      }
    } else {
      if (b > 0) {
        b--;
      } else {
        ans += 2;
      }
    }
  }
  console.log(ans);
}

solve();
