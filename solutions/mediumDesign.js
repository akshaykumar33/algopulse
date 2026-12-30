const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let inputIndex = 0;

const readInt = () => parseInt(input[inputIndex++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function maxOverlap(ls, rs, exclude) {
  const events = [];
  for (let i = 0; i < ls.length; i++) {
    if (ls[i] <= exclude && exclude <= rs[i]) continue;
    events.push([ls[i], 1]);
    events.push([rs[i] + 1, -1]);
  }
  events.sort((a, b) => (a[0] !== b[0] ? a[0] - b[0] : a[1] - b[1]));
  let cur = 0;
  let best = 0;
  for (let i = 0; i < events.length; i++) {
    cur += events[i][1];
    if (cur > best) best = cur;
  }
  return best;
}

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const m = readInt();
    const ls = new Array(n);
    const rs = new Array(n);
    for (let i = 0; i < n; i++) {
      ls[i] = readInt();
      rs[i] = readInt();
    }
    const a1 = maxOverlap(ls, rs, 1);
    const a2 = maxOverlap(ls, rs, m);
    print(a1 > a2 ? a1 : a2);
  }
}

solve();
printAll();
