const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const nextInt = () => parseInt(data[ptr++], 10);

const out = [];

function solve() {
  const t = nextInt();
  for (let tc = 0; tc < t; tc++) {
    const n = nextInt();
    const m = nextInt();
    const l = nextInt();
    const a = new Int32Array(n);
    for (let i = 0; i < n; i++) a[i] = nextInt();

    const d = new Int32Array(m);
    let flashPtr = 0;
    let rem = n;

    for (let sec = 1; sec <= l; sec++) {
      const k = m < rem + 1 ? m : rem + 1;
      let j = k - 1;
      d[j]++;
      while (j > 0 && d[j] > d[j - 1]) {
        const tmp = d[j];
        d[j] = d[j - 1];
        d[j - 1] = tmp;
        j--;
      }
      if (flashPtr < n && sec === a[flashPtr]) {
        for (let i = 0; i < m - 1; i++) d[i] = d[i + 1];
        d[m - 1] = 0;
        flashPtr++;
        rem--;
      }
    }

    out.push(d[0]);
  }
}

solve();
console.log(out.join('\n'));
