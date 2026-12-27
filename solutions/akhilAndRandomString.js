const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim();
const tokens = data.length ? data.split(/\s+/) : [];
let ptr = 0;

const readInt = () => parseInt(tokens[ptr++], 10);
const readStr = () => tokens[ptr++];

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  if (!tokens.length) return;
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const s = readStr();
    const k = readInt();
    const n = s.length;
    let rem = n - k;
    const st = [];
    for (let i = 0; i < n; i++) {
      const ch = s[i];
      while (rem > 0 && st.length > 0 && st[st.length - 1] > ch) {
        st.pop();
        rem--;
      }
      st.push(ch);
    }
    st.length = k;
    print(st.join(''));
  }
}

solve();
printAll();
