const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let idx = 0;
const nextInt = () => parseInt(data[idx++], 10);

const output = [];

function solve() {
  if (data.length === 0 || data[0] === '') return;
  const T = nextInt();
  for (let t = 0; t < T; t++) {
    const n = nextInt();
    let ans = 0;
    for (let i = 0; i < n; i++) {
      const v = nextInt();
      const cnt = (i + 1) * (n - i);
      ans += cnt * (v === 0 ? 2 : 1);
    }
    output.push(ans);
  }
}

solve();
console.log(output.join('\n'));
