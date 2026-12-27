const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let inputIndex = 0;

const readString = () => input[inputIndex++];
const readInt = () => parseInt(readString(), 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const s = readString();
    const k = readInt();
    const n = s.length;
    let rem = n - k;
    const st = [];
    for (let i = 0; i < n; i++) {
      const ch = s[i];
      while (st.length > 0 && rem > 0 && st[st.length - 1] > ch) {
        st.pop();
        rem--;
      }
      st.push(ch);
    }
    print(st.slice(0, k).join(''));
  }
}

solve();
printAll();
