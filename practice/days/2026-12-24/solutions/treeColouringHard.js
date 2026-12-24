const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let idx = 0;
const readInt = () => parseInt(data[idx++], 10);

const output = [];
function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const deg = new Int32Array(n + 1);
    const head = new Int32Array(n + 1).fill(-1);
    const nxt = new Int32Array(n + 1);
    let evenCnt = 1;
    const s = new Array(n - 1);
    for (let i = 2; i <= n; i++) {
      const p = readInt();
      nxt[i] = head[p];
      head[p] = i;
      deg[i] = 1;
      deg[p]++;
      if ((deg[p] & 1) === 0) evenCnt++;
      else evenCnt--;
      s[i - 2] = evenCnt === 0 ? '1' : '0';
    }
    output.push(s.join(''));
    if (evenCnt === 0) {
      const col = new Int32Array(n + 1);
      let c = 1;
      let pending = 1;
      for (let u = head[1]; u !== -1; u = nxt[u]) {
        if (pending === 0) {
          pending = u;
        } else {
          col[pending] = c;
          col[u] = c;
          c++;
          pending = 0;
        }
      }
      for (let node = 2; node <= n; node++) {
        pending = 0;
        for (let u = head[node]; u !== -1; u = nxt[u]) {
          if (pending === 0) {
            pending = u;
          } else {
            col[pending] = c;
            col[u] = c;
            c++;
            pending = 0;
          }
        }
      }
      const row = new Array(n);
      for (let i = 1; i <= n; i++) row[i - 1] = col[i];
      output.push(row.join(' '));
    }
  }
}

solve();
console.log(output.join('\n'));
