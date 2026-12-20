const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const nextInt = () => parseInt(data[ptr++], 10);

const out = [];

function solve() {
  const t = nextInt();
  for (let tc = 0; tc < t; tc++) {
    const n = nextInt();
    const a = new Int32Array(n);
    for (let i = 0; i < n; i++) a[i] = nextInt();

    const B = Math.floor(Math.sqrt(n));
    let ans = 0;

    for (let i = 0; i < n; i++) {
      const ai = a[i];
      if (ai >= n) continue;
      let lim = Math.floor((n - 1 - i) / ai);
      if (lim > B) lim = B;
      for (let y = 1; y <= lim; y++) {
        if (a[i + ai * y] === y) ans++;
      }
    }

    for (let j = 0; j < n; j++) {
      const aj = a[j];
      if (aj <= B || aj >= n) continue;
      let lim = Math.floor(j / aj);
      if (lim > B) lim = B;
      for (let x = 1; x <= lim; x++) {
        if (a[j - x * aj] === x) ans++;
      }
    }

    out.push(ans);
  }
}

solve();
console.log(out.join('\n'));
