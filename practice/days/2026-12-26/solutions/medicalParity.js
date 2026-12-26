const fs = require('fs');
const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;
const nextInt = () => parseInt(tokens[ptr++], 10);
const nextStr = () => tokens[ptr++];

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = nextInt();
  for (let t = 0; t < T; t++) {
    const x = nextStr();
    const y = nextStr();
    const n = x.length;
    let dp0 = 0;
    let dp1 = 1e9;
    for (let i = 0; i < n; i++) {
      const xb = x.charCodeAt(i) - 48;
      const yb = y.charCodeAt(i) - 48;
      const ndp0 = Math.min(dp0 + (xb !== 0 ? 1 : 0) + (yb !== 0 ? 1 : 0), dp1 + (xb !== 1 ? 1 : 0) + (yb !== 0 ? 1 : 0));
      const ndp1 = Math.min(dp0 + (xb !== 1 ? 1 : 0) + (yb !== 1 ? 1 : 0), dp1 + (xb !== 0 ? 1 : 0) + (yb !== 1 ? 1 : 0));
      dp0 = ndp0;
      dp1 = ndp1;
    }
    print(Math.min(dp0, dp1));
  }
}

solve();
printAll();
