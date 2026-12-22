const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let inputIndex = 0;

const readInt = () => parseInt(input[inputIndex++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  if (input.length === 0 || input[0] === '') return;
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const a = new Array(n);
    for (let i = 0; i < n; i++) a[i] = readInt();
    a.sort((x, y) => x - y);

    let maxFreq = 0;
    let distinct = 0;
    for (let i = 0; i < n; ) {
      let j = i;
      while (j < n && a[j] === a[i]) j++;
      const f = j - i;
      if (f > maxFreq) maxFreq = f;
      distinct++;
      i = j;
    }

    if (distinct <= 2 || maxFreq > Math.floor(n / 2)) {
      print('NO');
      continue;
    }

    const shift = Math.floor(n / 2);
    const c = new Array(n);
    for (let i = 0; i < n; i++) {
      c[i] = a[(i + shift) % n];
    }

    print('YES');
    print(a.join(' '));
    print(c.join(' '));
  }
}

solve();
printAll();
