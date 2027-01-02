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
    const n = nextInt();
    const s = nextStr();
    if (n === 1 || s[0] <= s[1]) {
      output.push(s[0] + s[0]);
      continue;
    }
    let k = 1;
    while (k < n && s[k] <= s[k - 1]) k++;
    const pref = s.slice(0, k);
    let rev = '';
    for (let i = k - 1; i >= 0; i--) rev += pref[i];
    output.push(pref + rev);
  }
}

solve();
console.log(output.join('\n'));
