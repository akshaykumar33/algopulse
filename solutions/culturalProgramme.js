const fs = require('fs');

function solve() {
  const buf = fs.readFileSync(0, 'utf8');
  const len = buf.length;
  let pos = 0;

  function nextInt() {
    while (pos < len && buf.charCodeAt(pos) <= 32) pos++;
    if (pos >= len) return null;
    let sign = 1;
    if (buf.charCodeAt(pos) === 45) {
      sign = -1;
      pos++;
    }
    let res = 0;
    while (pos < len && buf.charCodeAt(pos) > 32) {
      res = res * 10 + (buf.charCodeAt(pos) - 48);
      pos++;
    }
    return res * sign;
  }

  const n = nextInt();
  if (n === null) return;
  const starts = new Float64Array(n);
  const ends = new Float64Array(n);
  for (let i = 0; i < n; i++) {
    starts[i] = nextInt();
    ends[i] = nextInt();
  }
  starts.sort();
  ends.sort();

  let i = 0;
  let j = 0;
  let cur = 0;
  let ans = 0;
  while (i < n) {
    if (starts[i] < ends[j]) {
      cur++;
      if (cur > ans) ans = cur;
      i++;
    } else {
      cur--;
      j++;
    }
  }
  console.log(ans);
}

solve();
