const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

const readInt = () => parseInt(input[ptr++], 10);
const readStr = () => input[ptr++];

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const s = readStr();
    const n = s.length;
    let inf = false;
    for (let i = 0; i + 1 < n; i++) {
      const a = s[i];
      const b = s[i + 1];
      if ((a === '>' || a === '*') && (b === '<' || b === '*')) {
        inf = true;
        break;
      }
    }
    if (inf) {
      print(-1);
      continue;
    }
    let left = 0;
    let star = 0;
    let right = 0;
    for (let i = 0; i < n; i++) {
      const c = s[i];
      if (c === '<') left++;
      else if (c === '*') star++;
      else right++;
    }
    print(Math.max(left, right) + star);
  }
}

solve();
printAll();
