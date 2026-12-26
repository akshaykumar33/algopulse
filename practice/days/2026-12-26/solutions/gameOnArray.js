const fs = require('fs');
const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;
const nextInt = () => parseInt(tokens[ptr++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = nextInt();
  for (let t = 0; t < T; t++) {
    const n = nextInt();
    const a = new Array(n);
    let base = 0;
    for (let i = 0; i < n; i++) {
      const v = nextInt();
      a[i] = v;
      base += v >> 1;
    }
    a.sort((x, y) => x - y);
    const oddFreqs = [];
    let i = 0;
    while (i < n) {
      let j = i;
      while (j < n && a[j] === a[i]) j++;
      if (a[i] & 1) {
        oddFreqs.push(j - i);
      }
      i = j;
    }
    oddFreqs.sort((x, y) => y - x);
    let alice = base;
    let bob = base;
    for (let k = 0; k < oddFreqs.length; k++) {
      if ((k & 1) === 0) alice += oddFreqs[k];
      else bob += oddFreqs[k];
    }
    print(`${alice} ${bob}`);
  }
}

solve();
printAll();
