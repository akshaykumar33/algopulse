const fs = require('fs');
const data = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;
const nextInt = () => parseInt(data[ptr++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = nextInt();
  for (let t = 0; t < T; t++) {
    const n = nextInt();
    const m1 = nextInt();
    const m2 = nextInt();
    const e1 = new Array(m1);
    for (let i = 0; i < m1; i++) {
      e1[i] = [nextInt(), nextInt(), nextInt()];
    }
    const e2 = new Array(m2);
    for (let i = 0; i < m2; i++) {
      e2[i] = [nextInt(), nextInt(), nextInt()];
    }
    e2.sort((a, b) => b[2] - a[2]);
    e1.sort((a, b) => a[2] - b[2]);
    const par = new Int32Array(n);
    const sz = new Int32Array(n);
    for (let i = 0; i < n; i++) {
      par[i] = i;
      sz[i] = 1;
    }
    const find = (x) => {
      let r = x;
      while (par[r] !== r) r = par[r];
      while (par[x] !== r) {
        const nx = par[x];
        par[x] = r;
        x = nx;
      }
      return r;
    };
    const unite = (a, b) => {
      a = find(a);
      b = find(b);
      if (a === b) return false;
      if (sz[a] < sz[b]) {
        const tmp = a;
        a = b;
        b = tmp;
      }
      par[b] = a;
      sz[a] += sz[b];
      return true;
    };
    let used = 0;
    let profit = 0;
    let otherCost = 0;
    for (let i = 0; i < m2; i++) {
      if (unite(e2[i][0], e2[i][1])) {
        profit += e2[i][2];
        used++;
      }
    }
    for (let i = 0; i < m1; i++) {
      if (unite(e1[i][0], e1[i][1])) {
        otherCost += e1[i][2];
        used++;
      }
    }
    if (used !== n - 1) {
      print('Impossible');
    } else {
      print(profit + ' ' + (profit + otherCost));
    }
  }
}

solve();
printAll();
