const fs = require('fs');
const data = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let pos = 0;
const nextInt = () => Number(data[pos++]);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = nextInt();
  for (let t = 0; t < T; t++) {
    const n = nextInt();
    let pref = 0;
    let zeroSeen = false;
    let ok = true;
    for (let i = 0; i < n; i++) {
      const x = nextInt();
      pref += x;
      if (pref < 0) ok = false;
      if (zeroSeen && pref > 0) ok = false;
      if (pref === 0) zeroSeen = true;
    }
    if (pref !== 0) ok = false;
    print(ok ? 'Yes' : 'No');
  }
}

solve();
printAll();
