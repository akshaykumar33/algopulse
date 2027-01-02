const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let idx = 0;

const nextInt = () => parseInt(input[idx++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = nextInt();
  for (let t = 0; t < T; t++) {
    const n = nextInt();
    const m = nextInt();
    const a = new Int32Array(n);
    for (let i = 0; i < n; i++) a[i] = nextInt();

    const left = new Int32Array(n);
    const right = new Int32Array(n);
    const st = new Int32Array(n);
    let top = 0;

    for (let i = 0; i < n; i++) {
      while (top > 0 && a[st[top - 1]] < a[i]) top--;
      left[i] = top === 0 ? i + 1 : i - st[top - 1];
      st[top++] = i;
    }

    top = 0;
    for (let i = n - 1; i >= 0; i--) {
      while (top > 0 && a[st[top - 1]] <= a[i]) top--;
      right[i] = top === 0 ? n - i : st[top - 1] - i;
      st[top++] = i;
    }

    const order = new Int32Array(n);
    for (let i = 0; i < n; i++) order[i] = i;
    order.sort((i, j) => a[j] - a[i]);

    const vals = new Int32Array(n);
    const pref = new Float64Array(n);
    let k = 0;
    let sum = 0;
    for (let i = 0; i < n; i++) {
      const id = order[i];
      const cnt = left[id] * right[id];
      sum += cnt;
      if (k > 0 && vals[k - 1] === a[id]) {
        pref[k - 1] = sum;
      } else {
        vals[k] = a[id];
        pref[k] = sum;
        k++;
      }
    }

    for (let q = 0; q < m; q++) {
      const p = nextInt();
      let lo = 0;
      let hi = k - 1;
      while (lo < hi) {
        const mid = (lo + hi) >> 1;
        if (pref[mid] >= p) hi = mid;
        else lo = mid + 1;
      }
      print(vals[lo]);
    }
  }
}

solve();
printAll();
