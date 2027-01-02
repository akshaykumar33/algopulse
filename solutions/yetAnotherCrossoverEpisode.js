const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let idx = 0;

const nextInt = () => parseInt(input[idx++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = nextInt();
  const K = 99998;
  for (let t = 0; t < T; t++) {
    let d = nextInt();
    if (d === 0) {
      print(1);
      print(1);
      continue;
    }
    const res = [];
    while (d > 0) {
      const take = d > K ? K : d;
      if (res.length > 0) res.push(1);
      res.push(take + 2);
      res.push(take + 1);
      d -= take;
    }
    print(res.length);
    print(res.join(' '));
  }
}

solve();
printAll();
