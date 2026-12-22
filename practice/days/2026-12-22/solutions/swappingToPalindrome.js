const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let inputIndex = 0;

const readInt = () => parseInt(input[inputIndex++], 10);
const readStr = () => input[inputIndex++];

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  if (input.length === 0 || input[0] === '') return;
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const s = readStr().split('');
    let l = 0;
    let r = n - 1;
    let lockL = false;
    let lockR = false;
    let ops = 0;
    let ok = true;

    while (l < r) {
      if (s[l] === s[r]) {
        l++;
        r--;
        lockL = false;
        lockR = false;
      } else if (!lockL && l + 1 < r && s[l + 1] === s[r]) {
        const tmp = s[l];
        s[l] = s[l + 1];
        s[l + 1] = tmp;
        ops++;
        l++;
        r--;
        lockL = true;
        lockR = false;
      } else if (!lockR && r - 1 > l && s[l] === s[r - 1]) {
        const tmp = s[r];
        s[r] = s[r - 1];
        s[r - 1] = tmp;
        ops++;
        l++;
        r--;
        lockL = false;
        lockR = true;
      } else {
        ok = false;
        break;
      }
    }

    if (ok) {
      print('YES');
      print(ops);
    } else {
      print('NO');
    }
  }
}

solve();
printAll();
