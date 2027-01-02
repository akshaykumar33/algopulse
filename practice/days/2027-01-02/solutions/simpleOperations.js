const fs = require('fs');
const tokens = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let pos = 0;

const out = [];

function solve() {
  const T = parseInt(tokens[pos++], 10);
  for (let t = 0; t < T; t++) {
    const s = tokens[pos++];
    const r = tokens[pos++];
    const n = s.length;

    let l = 0;
    let k = 0;
    let first = -1;
    let last = -1;
    const gaps = [];

    let i = 0;
    while (i < n) {
      if (s.charCodeAt(i) !== r.charCodeAt(i)) {
        if (last !== -1) gaps.push(i - last - 1);
        else first = i;
        k++;
        while (i < n && s.charCodeAt(i) !== r.charCodeAt(i)) {
          l++;
          last = i;
          i++;
        }
      } else {
        i++;
      }
    }

    if (k === 0) {
      out.push(0);
      continue;
    }

    const gArr = Int32Array.from(gaps);
    gArr.sort();

    let curLen = l;
    let curK = k;
    let best = curK * curLen;
    for (let j = 0; j < gArr.length; j++) {
      curLen += gArr[j];
      curK--;
      const cost = curK * curLen;
      if (cost < best) best = cost;
    }
    out.push(best);
  }
}

solve();
console.log(out.join('\n'));
