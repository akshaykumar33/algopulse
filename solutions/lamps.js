const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let idx = 0;

const nextInt = () => parseInt(input[idx++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = nextInt();
  for (let t = 0; t < T; t++) {
    const n = nextInt();
    const groups = new Array(n + 1);
    for (let i = 0; i < n; i++) {
      const a = nextInt();
      const b = nextInt();
      if (groups[a] === undefined) {
        groups[a] = [b];
      } else {
        groups[a].push(b);
      }
    }
    let ans = 0;
    for (let a = 1; a <= n; a++) {
      const g = groups[a];
      if (g === undefined) continue;
      if (g.length > a) {
        g.sort((x, y) => y - x);
        for (let i = 0; i < a; i++) {
          ans += g[i];
        }
      } else {
        for (let i = 0; i < g.length; i++) {
          ans += g[i];
        }
      }
    }
    print(ans);
  }
}

solve();
printAll();
