const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\r?\n/);
let idx = 0;

const readLine = () => input[idx++];
const readInt = () => parseInt(readLine(), 10);
const readIntArray = () => readLine().trim().split(/\s+/).map(Number);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const [n, m] = readIntArray();
    const grid = [];
    for (let i = 0; i < n; i++) grid.push(readLine().trim());
    const vis = Array.from({ length: n }, () => new Uint8Array(m));
    let ok = true;
    const qr = [];
    const qc = [];
    for (let i = 0; i < n && ok; i++) {
      for (let j = 0; j < m && ok; j++) {
        if (grid[i][j] === '*' && !vis[i][j]) {
          let head = 0;
          qr.length = 0;
          qc.length = 0;
          qr.push(i);
          qc.push(j);
          vis[i][j] = 1;
          let minR = i, maxR = i, minC = j, maxC = j;
          while (head < qr.length) {
            const r = qr[head];
            const c = qc[head];
            head++;
            if (r < minR) minR = r;
            if (r > maxR) maxR = r;
            if (c < minC) minC = c;
            if (c > maxC) maxC = c;
            for (let dr = -1; dr <= 1; dr++) {
              const nr = r + dr;
              if (nr < 0 || nr >= n) continue;
              for (let dc = -1; dc <= 1; dc++) {
                if (dr === 0 && dc === 0) continue;
                const nc = c + dc;
                if (nc < 0 || nc >= m) continue;
                if (grid[nr][nc] === '*' && !vis[nr][nc]) {
                  vis[nr][nc] = 1;
                  qr.push(nr);
                  qc.push(nc);
                }
              }
            }
          }
          if (qr.length !== 3 || maxR - minR !== 1 || maxC - minC !== 1) {
            ok = false;
          }
        }
      }
    }
    print(ok ? 'YES' : 'NO');
  }
}

solve();
printAll();
