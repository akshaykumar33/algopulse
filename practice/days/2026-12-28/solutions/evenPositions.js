const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\r?\n/);
let inputIndex = 0;

const readLine = () => input[inputIndex++];
const readInt = () => parseInt(readLine(), 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const s = readLine().trim();
    const st = new Int32Array(n);
    let top = 0;
    let ans = 0;
    for (let i = 0; i < n; i++) {
      const ch = s[i];
      if (ch === '_') {
        if (top > 0) {
          top--;
          ans += i - st[top];
        } else {
          st[top++] = i;
        }
      } else if (ch === '(') {
        st[top++] = i;
      } else {
        top--;
        ans += i - st[top];
      }
    }
    print(ans);
  }
}

solve();
printAll();
