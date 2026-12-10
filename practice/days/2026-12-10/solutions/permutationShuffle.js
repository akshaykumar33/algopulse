const fs = require('fs');

const data = fs.readFileSync(0, 'utf-8');
let pos = 0;
const len = data.length;

function nextInt() {
  while (pos < len && data.charCodeAt(pos) <= 32) pos++;
  let res = 0;
  while (pos < len) {
    const c = data.charCodeAt(pos);
    if (c <= 32) break;
    res = res * 10 + (c - 48);
    pos++;
  }
  return res;
}

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const t = nextInt();
  for (let tc = 0; tc < t; tc++) {
    const n = nextInt();
    const m = nextInt();
    const p = new Int32Array(n + 1);
    for (let i = 1; i <= n; i++) p[i] = nextInt();

    const maxR = new Int32Array(n + 1);
    for (let i = 0; i < m; i++) {
      const l = nextInt();
      const r = nextInt();
      if (r > maxR[l]) maxR[l] = r;
    }

    let ok = true;
    let compStart = 1;
    let curR = 1;
    let minP = n + 1;
    let maxP = 0;

    for (let i = 1; i <= n; i++) {
      if (maxR[i] > curR) curR = maxR[i];
      if (p[i] < minP) minP = p[i];
      if (p[i] > maxP) maxP = p[i];

      if (i === curR) {
        if (minP !== compStart || maxP !== curR) {
          ok = false;
          break;
        }
        compStart = i + 1;
        curR = i + 1;
        minP = n + 1;
        maxP = 0;
      }
    }

    print(ok ? 'Possible' : 'Impossible');
  }
}

solve();
printAll();
