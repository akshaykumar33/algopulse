const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

const readInt = () => parseInt(input[ptr++], 10);

function solve() {
  const t = readInt();
  const out = new Array(t);
  for (let tc = 0; tc < t; tc++) {
    const n = readInt();
    const m = readInt();
    const arr = new Array(n);
    for (let i = 0; i < n; i++) {
      arr[i] = input[ptr++];
    }
    const cand = new Array(m);
    for (let j = 0; j < m; j++) cand[j] = arr[0].charCodeAt(j);
    const check = () => {
      for (let i = 0; i < n; i++) {
        let diff = 0;
        const s = arr[i];
        for (let j = 0; j < m; j++) {
          if (s.charCodeAt(j) !== cand[j]) {
            diff++;
            if (diff > 1) return false;
          }
        }
      }
      return true;
    };
    let res = '-1';
    if (check()) {
      res = arr[0];
    } else {
      outer: for (let j = 0; j < m; j++) {
        const orig = cand[j];
        for (let c = 97; c <= 122; c++) {
          if (c === orig) continue;
          cand[j] = c;
          if (check()) {
            res = String.fromCharCode(...cand);
            break outer;
          }
        }
        cand[j] = orig;
      }
    }
    out[tc] = res;
  }
  console.log(out.join('\n'));
}

solve();
