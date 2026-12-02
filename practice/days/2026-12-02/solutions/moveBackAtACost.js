const fs = require('fs');
const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;
const readInt = () => parseInt(tokens[ptr++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  if (tokens.length === 0 || tokens[0] === '') return;
  const t = readInt();
  for (let tc = 0; tc < t; tc++) {
    const n = readInt();
    const st = [];
    const moved = [];
    let minM = Infinity;
    for (let i = 0; i < n; i++) {
      const x = readInt();
      while (st.length > 0 && st[st.length - 1] > x) {
        const p = st.pop();
        moved.push(p);
        if (p + 1 < minM) minM = p + 1;
      }
      st.push(x);
    }
    while (st.length > 0 && st[st.length - 1] > minM) {
      moved.push(st.pop());
    }
    moved.sort((a, b) => a - b);
    for (let i = 0; i < moved.length; i++) {
      st.push(moved[i] + 1);
    }
    print(st.join(' '));
  }
}

solve();
printAll();
