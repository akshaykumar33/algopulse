const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

const readInt = () => parseInt(input[ptr++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const parent = new Int32Array(n + 1);
    const size = new Int32Array(n + 1);
    const owner = new Int32Array(n + 1);
    const mx = new Int32Array(n + 1);
    for (let i = 1; i <= n; i++) {
      parent[i] = i;
      size[i] = 1;
      owner[i] = i;
      mx[i] = readInt();
    }
    const find = (x) => {
      let r = x;
      while (parent[r] !== r) r = parent[r];
      while (parent[x] !== r) {
        const nxt = parent[x];
        parent[x] = r;
        x = nxt;
      }
      return r;
    };
    const q = readInt();
    for (let i = 0; i < q; i++) {
      const type = readInt();
      if (type === 0) {
        const x = readInt();
        const y = readInt();
        let rx = find(x);
        let ry = find(y);
        if (rx === ry) {
          print('Invalid query!');
        } else if (mx[rx] !== mx[ry]) {
          const winOwner = mx[rx] > mx[ry] ? owner[rx] : owner[ry];
          const winMax = mx[rx] > mx[ry] ? mx[rx] : mx[ry];
          if (size[rx] < size[ry]) {
            const tmp = rx;
            rx = ry;
            ry = tmp;
          }
          parent[ry] = rx;
          size[rx] += size[ry];
          owner[rx] = winOwner;
          mx[rx] = winMax;
        }
      } else {
        const x = readInt();
        print(owner[find(x)]);
      }
    }
  }
}

solve();
printAll();
