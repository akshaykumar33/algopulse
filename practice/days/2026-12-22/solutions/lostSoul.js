const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const nextInt = () => parseInt(data[ptr++], 10);

function solve() {
  if (!data[0]) return;
  const t = nextInt();
  const out = [];
  const seen = new Int32Array(200005);
  let stamp = 0;
  for (let tc = 0; tc < t; tc++) {
    const n = nextInt();
    const a = new Int32Array(n);
    const b = new Int32Array(n);
    for (let i = 0; i < n; i++) a[i] = nextInt();
    for (let i = 0; i < n; i++) b[i] = nextInt();
    stamp++;
    let ans = 0;
    for (let i = n - 1; i >= 0; i--) {
      if (i + 2 < n) {
        seen[a[i + 2]] = stamp;
        seen[b[i + 2]] = stamp;
      }
      if (
        a[i] === b[i] ||
        (i + 1 < n && (a[i] === a[i + 1] || b[i] === b[i + 1])) ||
        seen[a[i]] === stamp ||
        seen[b[i]] === stamp
      ) {
        ans = i + 1;
        break;
      }
    }
    out.push(String(ans));
  }
  console.log(out.join('\n'));
}

solve();
