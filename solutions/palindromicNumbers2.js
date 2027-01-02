const fs = require('fs');
const data = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let pos = 0;
const nextStr = () => data[pos++];
const nextInt = () => Number(data[pos++]);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = nextInt();
  for (let t = 0; t < T; t++) {
    const n = nextInt();
    const s = nextStr();
    const res = new Array(n);
    if (s[0] !== '9') {
      for (let i = 0; i < n; i++) {
        res[i] = 9 - (s.charCodeAt(i) - 48);
      }
    } else {
      let borrow = 0;
      for (let i = n - 1; i >= 0; i--) {
        let cur = 1 - borrow;
        const d = s.charCodeAt(i) - 48;
        if (cur < d) {
          cur += 10;
          borrow = 1;
        } else {
          borrow = 0;
        }
        res[i] = cur - d;
      }
    }
    print(res.join(''));
  }
}

solve();
printAll();
