const fs = require('fs');
const data = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

const readInt = () => parseInt(data[ptr++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  if (data.length === 0 || data[0] === '') return;
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const a = new Int32Array(n);
    for (let i = 0; i < n; i++) a[i] = readInt();

    const st = new Int32Array(n);
    let sp = 0;
    let ans = 0;

    for (let i = 0; i < n; i++) {
      const v = a[i];
      if (i > 0 && v > a[i - 1] + 1) sp = 0;
      while (sp > 0 && a[st[sp - 1]] >= v) sp--;
      let par = -1;
      if (sp > 0) par = st[sp - 1];
      ans += (i - par) * (n - i);
      st[sp++] = i;
    }

    print(ans);
  }
}

solve();
printAll();
