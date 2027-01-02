const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let idx = 0;
const nextInt = () => parseInt(data[idx++], 10);
const nextStr = () => data[idx++];

const output = [];

function solve() {
  if (data.length === 0 || data[0] === '') return;
  const T = nextInt();
  for (let t = 0; t < T; t++) {
    const a = nextStr();
    const s = nextStr();
    let i = a.length - 1;
    let j = s.length - 1;
    const digits = [];
    let ok = true;
    while (j >= 0) {
      const da = i >= 0 ? a.charCodeAt(i) - 48 : 0;
      const ds = s.charCodeAt(j) - 48;
      if (ds >= da) {
        digits.push(ds - da);
        i--;
        j--;
      } else {
        if (j === 0) {
          ok = false;
          break;
        }
        const ds2 = (s.charCodeAt(j - 1) - 48) * 10 + ds;
        if (ds2 < 10 || ds2 > 18 || ds2 < da || ds2 - da > 9) {
          ok = false;
          break;
        }
        digits.push(ds2 - da);
        i--;
        j -= 2;
      }
    }
    if (!ok || i >= 0) {
      output.push('-1');
      continue;
    }
    while (digits.length > 1 && digits[digits.length - 1] === 0) {
      digits.pop();
    }
    if (digits.length === 1 && digits[0] === 0) {
      output.push('-1');
      continue;
    }
    output.push(digits.reverse().join(''));
  }
}

solve();
console.log(output.join('\n'));
