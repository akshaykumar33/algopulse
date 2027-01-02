const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let idx = 0;

const readLine = () => input[idx++];
const readInt = () => parseInt(readLine(), 10);
const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

const PERMS = [
  [0, 1, 2],
  [0, 2, 1],
  [1, 0, 2],
  [1, 2, 0],
  [2, 0, 1],
  [2, 1, 0]
];

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const s = readLine();
    const cnt = [0, 0, 0];
    const inv = [
      [0, 0, 0],
      [0, 0, 0],
      [0, 0, 0]
    ];
    for (let i = 0; i < s.length; i++) {
      const code = s.charCodeAt(i);
      const c = code === 114 ? 0 : code === 103 ? 1 : 2;
      inv[0][c] += cnt[0];
      inv[1][c] += cnt[1];
      inv[2][c] += cnt[2];
      cnt[c]++;
    }
    let ans = Infinity;
    for (let p = 0; p < 6; p++) {
      const a = PERMS[p][0];
      const b = PERMS[p][1];
      const c = PERMS[p][2];
      const cost = inv[b][a] + inv[c][a] + inv[c][b];
      if (cost < ans) ans = cost;
    }
    print(ans);
  }
}

solve();
printAll();
