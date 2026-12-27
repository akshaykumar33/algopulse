const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let idx = 0;

const readInt = () => parseInt(input[idx++], 10);
const readStr = () => input[idx++];

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const p = readStr();
    const s = readStr();
    let i = 0;
    let j = 0;
    let ok = true;
    while (i < p.length && j < s.length) {
      if (p[i] !== s[j]) {
        ok = false;
        break;
      }
      const ch = p[i];
      let cp = 0;
      while (i < p.length && p[i] === ch) {
        i++;
        cp++;
      }
      let cs = 0;
      while (j < s.length && s[j] === ch) {
        j++;
        cs++;
      }
      if (cs < cp || cs > cp * 2) {
        ok = false;
        break;
      }
    }
    if (i !== p.length || j !== s.length) ok = false;
    print(ok ? 'YES' : 'NO');
  }
}

solve();
printAll();
