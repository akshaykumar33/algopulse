const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let inputIndex = 0;

const readInt = () => parseInt(input[inputIndex++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const m = readInt();
    const u = new Int32Array(m);
    const v = new Int32Array(m);
    const deg = new Int32Array(n + 1);
    for (let i = 0; i < m; i++) {
      const a = readInt();
      const b = readInt();
      u[i] = a;
      v[i] = b;
      deg[a]++;
      deg[b]++;
    }

    let chosen = -1;
    for (let i = 1; i <= n; i++) {
      if (deg[i] < n - 1) {
        chosen = i;
        break;
      }
    }

    const color = new Int32Array(m);
    if (chosen !== -1) {
      print(2);
      for (let i = 0; i < m; i++) {
        color[i] = u[i] === chosen || v[i] === chosen ? 1 : 2;
      }
    } else {
      print(3);
      for (let i = 0; i < m; i++) {
        const a = u[i];
        const b = v[i];
        if ((a === 1 && b === 2) || (a === 2 && b === 1)) {
          color[i] = 1;
        } else if (a === 1 || b === 1) {
          color[i] = 2;
        } else {
          color[i] = 3;
        }
      }
    }
    print(color.join(' '));
  }
}

solve();
printAll();
