const fs = require('fs');
const data = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

const readInt = () => parseInt(data[ptr++], 10);
const readStr = () => data[ptr++];

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  if (data.length === 0 || data[0] === '') return;
  const T = readInt();
  for (let tc = 0; tc < T; tc++) {
    const n = readInt();
    const a = readStr();
    const b = readStr();

    const res = new Uint8Array(n + 2);
    let popA = 0;
    let popB = 0;
    let borrow = 0;
    for (let i = n - 1, pos = 1; i >= 0; i--, pos++) {
      const ba = a.charCodeAt(i) - 48;
      const bb = b.charCodeAt(i) - 48;
      popA += ba;
      popB += bb;
      let diff = bb - ba - borrow;
      if (diff < 0) {
        diff += 2;
        borrow = 1;
      } else {
        borrow = 0;
      }
      res[pos] = diff;
    }

    let delta = popA - popB;
    let idx = 0;
    if (delta >= 0) {
      let carry = delta;
      while (carry > 0 && idx < res.length) {
        const s = res[idx] + carry;
        res[idx] = s & 1;
        carry = s >> 1;
        idx++;
      }
    } else {
      let br = -delta;
      while (br > 0 && idx < res.length) {
        const s = res[idx] - (br & 1);
        if (s < 0) {
          res[idx] = s + 2;
          br = (br >> 1) + 1;
        } else {
          res[idx] = s;
          br >>= 1;
        }
        idx++;
      }
    }

    let top = res.length - 1;
    while (top > 0 && res[top] === 0) top--;
    const out = new Array(top + 1);
    for (let i = top, j = 0; i >= 0; i--, j++) {
      out[j] = res[i];
    }
    print(out.join(''));
  }
}

solve();
printAll();
