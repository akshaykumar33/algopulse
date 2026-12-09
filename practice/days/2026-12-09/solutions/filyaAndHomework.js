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
  let c = 0;
  let v0 = 0;
  let v1 = 0;
  let v2 = 0;
  for (let i = 0; i < n; i++) {
    const x = nextInt();
    if (c === 0) {
      v0 = x;
      c = 1;
    } else if (x === v0) {
      continue;
    } else if (c === 1) {
      v1 = x;
      c = 2;
    } else if (x === v1) {
      continue;
    } else if (c === 2) {
      v2 = x;
      c = 3;
    } else if (x === v2) {
      continue;
    } else {
      c = 4;
      break;
    }
  }
  if (c <= 2) {
    console.log('YES');
  } else if (c === 4) {
    console.log('NO');
  } else {
    const arr = [v0, v1, v2].sort((a, b) => a - b);
    console.log(arr[1] * 2 === arr[0] + arr[2] ? 'YES' : 'NO');
  }
}

solve();
