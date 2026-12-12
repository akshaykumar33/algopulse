const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

const readInt = () => parseInt(input[ptr++], 10);

function solve() {
  const n = readInt();
  const a = new Int32Array(n);
  for (let i = 0; i < n; i++) {
    a[i] = readInt();
  }
  const red = new Uint8Array(n);
  let ans = 0;
  let i = 0;
  while (i < n) {
    if (a[i] === 0) {
      i++;
      continue;
    }
    let j = i;
    let hasTwo = false;
    while (j < n && a[j] > 0) {
      if (a[j] === 2) hasTwo = true;
      red[j] = 1;
      j++;
    }
    ans++;
    if (hasTwo) {
      if (i > 0) red[i - 1] = 1;
      if (j < n) red[j] = 1;
    } else {
      if (i > 0 && !red[i - 1]) {
        red[i - 1] = 1;
      } else if (j < n) {
        red[j] = 1;
      }
    }
    i = j;
  }
  for (let k = 0; k < n; k++) {
    if (!red[k]) ans++;
  }
  console.log(ans);
}

solve();
