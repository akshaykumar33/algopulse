const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8');
let pos = 0;
const len = input.length;

function nextInt() {
  while (pos < len && input.charCodeAt(pos) <= 32) pos++;
  let res = 0;
  while (pos < len && input.charCodeAt(pos) > 32) {
    res = res * 10 + (input.charCodeAt(pos) - 48);
    pos++;
  }
  return res;
}

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  if (len === 0) return;
  const T = nextInt();
  const dx = [-2, -2, -1, -1, 1, 1, 2, 2];
  const dy = [-1, 1, -2, 2, -2, 2, -1, 1];
  for (let tc = 0; tc < T; tc++) {
    const n = nextInt();
    const m = nextInt();
    const row = new Uint8Array(n);
    const col = new Uint8Array(n);
    const d1 = new Uint8Array(2 * n);
    const d2 = new Uint8Array(2 * n);
    const atk = new Uint8Array(n * n);
    for (let i = 0; i < m; i++) {
      const x = nextInt() - 1;
      const y = nextInt() - 1;
      row[x] = 1;
      col[y] = 1;
      d1[x - y + n] = 1;
      d2[x + y] = 1;
      for (let k = 0; k < 8; k++) {
        const nx = x + dx[k];
        const ny = y + dy[k];
        if (nx >= 0 && nx < n && ny >= 0 && ny < n) {
          atk[nx * n + ny]++;
        }
      }
    }
    let ans = 0;
    for (let r = 0; r < n; r++) {
      if (row[r]) continue;
      const base = r * n;
      for (let c = 0; c < n; c++) {
        if (!col[c] && !d1[r - c + n] && !d2[r + c] && atk[base + c] >= 2) {
          ans++;
        }
      }
    }
    print(ans);
  }
}

solve();
printAll();
