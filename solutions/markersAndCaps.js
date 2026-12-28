const fs = require('fs');
const data = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

const readInt = () => parseInt(data[ptr++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const a = new Int32Array(n);
    const order = new Int32Array(n);
    for (let i = 0; i < n; i++) {
      a[i] = readInt();
      order[i] = i;
    }
    order.sort((x, y) => a[x] - a[y]);

    let maxFreq = 0;
    let cur = 0;
    for (let i = 0; i < n; i++) {
      if (i > 0 && a[order[i]] === a[order[i - 1]]) cur++;
      else cur = 1;
      if (cur > maxFreq) maxFreq = cur;
    }

    if (maxFreq > (n >> 1)) {
      print('No');
      continue;
    }

    const ans = new Int32Array(n);
    for (let i = 0; i < n; i++) {
      let j = i + maxFreq;
      if (j >= n) j -= n;
      ans[order[i]] = a[order[j]];
    }
    print('Yes');
    print(ans.join(' '));
  }
}

solve();
printAll();
