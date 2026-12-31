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
    const sz = n * m;
    const grid = new Int32Array(sz);
    for (let i = 0; i < sz; i++) {
      grid[i] = nextInt();
    }
    const stack = new Int32Array(sz);
    let ans = 0;
    for (let i = 0; i < sz; i++) {
      if (grid[i] === 0) continue;
      let top = 0;
      let sum = grid[i];
      grid[i] = 0;
      stack[top++] = i;
      while (top > 0) {
        const cur = stack[--top];
        const r = (cur / m) | 0;
        const c = cur - r * m;
        if (r > 0) {
          const ni = cur - m;
          if (grid[ni] !== 0) {
            sum += grid[ni];
            grid[ni] = 0;
            stack[top++] = ni;
          }
        }
        if (r + 1 < n) {
          const ni = cur + m;
          if (grid[ni] !== 0) {
            sum += grid[ni];
            grid[ni] = 0;
            stack[top++] = ni;
          }
        }
        if (c > 0) {
          const ni = cur - 1;
          if (grid[ni] !== 0) {
            sum += grid[ni];
            grid[ni] = 0;
            stack[top++] = ni;
          }
        }
        if (c + 1 < m) {
          const ni = cur + 1;
          if (grid[ni] !== 0) {
            sum += grid[ni];
            grid[ni] = 0;
            stack[top++] = ni;
          }
        }
      }
      if (sum > ans) ans = sum;
    }
    print(ans);
  }
}

solve();
printAll();
