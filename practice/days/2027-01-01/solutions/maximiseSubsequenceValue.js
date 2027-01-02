const fs = require('fs');
const buf = fs.readFileSync(0);
let pos = 0;
const len = buf.length;

function nextInt() {
  while (pos < len && buf[pos] <= 32) pos++;
  let sign = 1;
  if (pos < len && buf[pos] === 45) {
    sign = -1;
    pos++;
  }
  let res = 0;
  while (pos < len && buf[pos] > 32) {
    res = res * 10 + (buf[pos++] - 48);
  }
  return res * sign;
}

const output = [];

function solve() {
  const T = nextInt();
  for (let t = 0; t < T; t++) {
    const n = nextInt();
    const arr = new Float64Array(n);
    let posCnt = 0;
    let sum = 0;
    for (let i = 0; i < n; i++) {
      const v = nextInt();
      arr[i] = v;
      if (v > 0) {
        posCnt++;
        sum += v;
      }
    }
    output.push(sum);
    if (posCnt === 0) {
      output.push('0');
      continue;
    }
    const chosen = [];
    for (let i = 0; i < posCnt; i++) {
      if (arr[i] <= 0) chosen.push(i + 1);
    }
    for (let i = posCnt; i < n; i++) {
      if (arr[i] > 0) chosen.push(i + 1);
    }
    if (chosen.length === 0) {
      output.push('0');
    } else {
      output.push(chosen.length + ' ' + chosen.join(' '));
    }
  }
  console.log(output.join('\n'));
}

solve();
