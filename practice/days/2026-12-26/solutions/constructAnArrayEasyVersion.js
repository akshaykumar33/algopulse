const fs = require('fs');
const data = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

const readInt = () => parseInt(data[ptr++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  if (data.length === 0 || data[0] === '') return;
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const m = readInt();
    const mat = new Uint8Array(n * n);
    for (let k = 0; k < m; k++) {
      const o = readInt();
      const i = readInt() - 1;
      const j = readInt() - 1;
      const val = o === 1 ? 1 : 0;
      mat[i * n + j] = val;
      mat[j * n + i] = val;
    }

    const pos = [];
    const neg = [];
    for (let i = 0; i < n; i++) {
      if (mat[i * n + i] === 1) pos.push(i);
      else neg.push(i);
    }

    let ok = true;
    for (let a = 0; a < pos.length && ok; a++) {
      const u = pos[a];
      const base = u * n;
      for (let b = a + 1; b < pos.length; b++) {
        if (mat[base + pos[b]] !== 1) {
          ok = false;
          break;
        }
      }
    }
    for (let a = 0; a < neg.length && ok; a++) {
      const u = neg[a];
      const base = u * n;
      for (let b = a + 1; b < neg.length; b++) {
        if (mat[base + neg[b]] !== 0) {
          ok = false;
          break;
        }
      }
    }

    if (!ok) {
      print('NO');
      continue;
    }

    const ans = new Int32Array(n);
    const degP = new Int32Array(pos.length);
    for (let a = 0; a < pos.length; a++) {
      const u = pos[a];
      const base = u * n;
      let d = 0;
      for (let b = 0; b < neg.length; b++) {
        if (mat[base + neg[b]] === 1) d++;
      }
      degP[a] = d;
      ans[u] = d;
    }

    const INF = neg.length + 2;
    for (let b = 0; b < neg.length; b++) {
      const v = neg[b];
      let minX = INF;
      for (let a = 0; a < pos.length; a++) {
        const u = pos[a];
        if (mat[u * n + v] === 1) {
          if (degP[a] < minX) minX = degP[a];
        }
      }
      ans[v] = minX === INF ? neg.length + 1 : minX;
    }

    for (let a = 0; a < pos.length && ok; a++) {
      const u = pos[a];
      const xu = ans[u];
      const base = u * n;
      for (let b = 0; b < neg.length; b++) {
        const v = neg[b];
        const expect = xu >= ans[v] ? 1 : 0;
        if (mat[base + v] !== expect) {
          ok = false;
          break;
        }
      }
    }

    if (!ok) {
      print('NO');
      continue;
    }

    for (let b = 0; b < neg.length; b++) {
      ans[neg[b]] = -ans[neg[b]];
    }

    print('YES');
    print(Array.from(ans).join(' '));
  }
}

solve();
printAll();
