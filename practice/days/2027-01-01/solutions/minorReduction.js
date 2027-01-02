const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let idx = 0;
const nextStr = () => data[idx++];
const nextInt = () => parseInt(data[idx++], 10);

const output = [];

function solve() {
  if (data.length === 0 || data[0] === '') return;
  const T = nextInt();
  for (let t = 0; t < T; t++) {
    const s = nextStr();
    const n = s.length;
    let pos = -1;
    for (let i = n - 2; i >= 0; i--) {
      const sum = (s.charCodeAt(i) - 48) + (s.charCodeAt(i + 1) - 48);
      if (sum >= 10) {
        pos = i;
        break;
      }
    }
    if (pos !== -1) {
      const sum = (s.charCodeAt(pos) - 48) + (s.charCodeAt(pos + 1) - 48);
      output.push(s.slice(0, pos) + String(sum) + s.slice(pos + 2));
    } else {
      const sum = (s.charCodeAt(0) - 48) + (s.charCodeAt(1) - 48);
      output.push(String(sum) + s.slice(2));
    }
  }
}

solve();
console.log(output.join('\n'));
