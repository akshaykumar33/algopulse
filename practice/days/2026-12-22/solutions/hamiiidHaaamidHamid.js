const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const nextInt = () => parseInt(data[ptr++], 10);

function solve() {
  if (!data[0]) return;
  const t = nextInt();
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const n = nextInt();
    const x = nextInt();
    const s = data[ptr++];
    let leftWall = 0;
    for (let i = x - 2; i >= 0; i--) {
      if (s.charCodeAt(i) === 35) {
        leftWall = i + 1;
        break;
      }
    }
    let rightWall = n + 1;
    for (let i = x; i < n; i++) {
      if (s.charCodeAt(i) === 35) {
        rightWall = i + 1;
        break;
      }
    }
    const c1 = Math.min(x, n - rightWall + 2);
    const c2 = Math.min(leftWall + 1, n - x + 1);
    out.push(String(c1 > c2 ? c1 : c2));
  }
  console.log(out.join('\n'));
}

solve();
