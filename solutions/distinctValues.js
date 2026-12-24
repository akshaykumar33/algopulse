const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let idx = 0;
const readInt = () => parseInt(data[idx++], 10);

const output = [];
function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const a = new Int32Array(n);
    for (let i = 0; i < n; i++) a[i] = readInt();
    const st = [];
    const seen = new Set();
    for (let i = 0; i < n; i++) {
      while (st.length > 0 && a[st[st.length - 1]] <= a[i]) {
        const top = st.pop();
        seen.add(a[i] - a[top]);
      }
      if (st.length > 0) {
        seen.add(a[st[st.length - 1]] - a[i]);
      }
      st.push(i);
    }
    output.push(seen.size);
  }
}

solve();
console.log(output.join('\n'));
