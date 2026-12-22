const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let inputIndex = 0;

const readInt = () => parseInt(input[inputIndex++], 10);
const readStr = () => input[inputIndex++];

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  if (input.length === 0 || input[0] === '') return;
  const T = readInt();
  const INF = 1e9;
  const keep = new Int32Array(105);
  const del = new Int32Array(105);
  const tc = new Int32Array(105);

  for (let t = 0; t < T; t++) {
    const n = readInt();
    const m = readInt();
    const s = readStr();
    const target = readStr();

    for (let j = 0; j < m; j++) tc[j] = target.charCodeAt(j);

    keep[0] = 0;
    del[0] = INF;
    for (let j = 1; j <= m; j++) {
      keep[j] = INF;
      del[j] = INF;
    }

    for (let i = 0; i < n; i++) {
      const c = s.charCodeAt(i);
      for (let j = m; j >= 1; j--) {
        const kd = keep[j] + 1;
        const nd = del[j] < kd ? del[j] : kd;
        let nk = INF;
        if (c === tc[j - 1]) {
          nk = keep[j - 1] < del[j - 1] ? keep[j - 1] : del[j - 1];
        }
        del[j] = nd;
        keep[j] = nk;
      }
      const kd0 = keep[0] + 1;
      del[0] = del[0] < kd0 ? del[0] : kd0;
      keep[0] = INF;
    }

    const ans = keep[m] < del[m] ? keep[m] : del[m];
    print(ans >= INF ? -1 : ans);
  }
}

solve();
printAll();
