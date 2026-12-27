const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim();
const tokens = data.length ? data.split(/\s+/) : [];
let ptr = 0;

const readInt = () => parseInt(tokens[ptr++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  if (!tokens.length) return;
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const q = readInt();
    const a = new Int32Array(n);
    for (let i = 0; i < n; i++) a[i] = readInt();
    let ans = 1;
    for (let i = 1; i < n; i++) {
      if (a[i] !== a[i - 1]) ans++;
    }
    for (let i = 0; i < q; i++) {
      const x = readInt() - 1;
      const y = readInt();
      if (x > 0 && a[x] !== a[x - 1]) ans--;
      if (x + 1 < n && a[x] !== a[x + 1]) ans--;
      a[x] = y;
      if (x > 0 && a[x] !== a[x - 1]) ans++;
      if (x + 1 < n && a[x] !== a[x + 1]) ans++;
      print(ans);
    }
  }
}

solve();
printAll();
