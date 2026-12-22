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
    const m = Number(data[ptr++]);
    const maxM = (n * (n + 1)) / 2;
    if (m < n || m > maxM) {
      out.push('-1');
      continue;
    }
    let rem = m - n;
    const chain = [];
    const others = [];
    for (let v = n; v >= 2; v--) {
      if (rem >= v - 1) {
        chain.push(v);
        rem -= v - 1;
      } else {
        others.push(v);
      }
    }
    chain.push(1);
    out.push(String(chain[0]));
    for (let i = 0; i < chain.length - 1; i++) {
      out.push(chain[i] + ' ' + chain[i + 1]);
    }
    for (let i = 0; i < others.length; i++) {
      out.push('1 ' + others[i]);
    }
  }
  process.stdout.write(out.join('\n') + '\n');
}

solve();
