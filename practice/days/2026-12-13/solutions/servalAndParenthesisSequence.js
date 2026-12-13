const fs = require('fs');
const raw = fs.readFileSync(0, 'utf-8').trim();
const tokens = raw ? raw.split(/\s+/) : [];
let ptr = 0;

function solve() {
  if (ptr >= tokens.length) return;
  const n = parseInt(tokens[ptr++], 10);
  const s = tokens[ptr++];
  if (n & 1) {
    console.log(':(');
    return;
  }
  let openCnt = 0;
  for (let i = 0; i < n; i++) {
    if (s.charCodeAt(i) === 40) openCnt++;
  }
  let needOpen = (n >> 1) - openCnt;
  if (needOpen < 0) {
    console.log(':(');
    return;
  }
  const arr = new Array(n);
  let bal = 0;
  for (let i = 0; i < n; i++) {
    const ch = s.charCodeAt(i);
    if (ch === 63) {
      if (needOpen > 0) {
        arr[i] = '(';
        needOpen--;
        bal++;
      } else {
        arr[i] = ')';
        bal--;
      }
    } else if (ch === 40) {
      arr[i] = '(';
      bal++;
    } else {
      arr[i] = ')';
      bal--;
    }
    if (i < n - 1 && bal <= 0) {
      console.log(':(');
      return;
    }
  }
  if (bal !== 0) {
    console.log(':(');
    return;
  }
  console.log(arr.join(''));
}

solve();
