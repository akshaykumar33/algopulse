const fs = require('fs');
const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

const readInt = () => parseInt(tokens[ptr++], 10);
const readStr = () => tokens[ptr++];
const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  if (tokens[0] === '') return;
  const T = readInt();
  const diff = new Uint8Array(5005);
  const arr = new Uint8Array(5005);
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const s = readStr();
    for (let i = 0; i < n; i++) {
      arr[i] = s.charCodeAt(i) - 48;
    }
    let ans = 1;
    for (let k = n; k >= 2; k--) {
      diff.fill(0, 0, n + 1);
      let cur = 0;
      let ok = true;
      for (let i = 0; i < n; i++) {
        cur ^= diff[i];
        if ((arr[i] ^ cur) === 0) {
          if (i + k > n) {
            ok = false;
            break;
          }
          cur ^= 1;
          diff[i + k] ^= 1;
        }
      }
      if (ok) {
        ans = k;
        break;
      }
    }
    print(ans);
  }
}

solve();
printAll();
