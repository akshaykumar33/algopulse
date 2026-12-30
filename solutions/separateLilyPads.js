const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\r?\n/);
let inputIndex = 0;

const readLine = () => input[inputIndex++];
const readInt = () => parseInt(readLine(), 10);
const readIntArray = () => readLine().trim().split(/\s+/).map(Number);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

const LIMIT = 1073741824;

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const arr = readIntArray();
    const cnt = new Map();
    const heap = [];

    const push = (x) => {
      heap.push(x);
      let i = heap.length - 1;
      while (i > 0) {
        const p = (i - 1) >> 1;
        if (heap[p] <= heap[i]) break;
        const tmp = heap[p];
        heap[p] = heap[i];
        heap[i] = tmp;
        i = p;
      }
    };

    const pop = () => {
      const top = heap[0];
      const last = heap.pop();
      if (heap.length > 0) {
        heap[0] = last;
        let i = 0;
        const len = heap.length;
        while (true) {
          let l = (i << 1) + 1;
          let r = l + 1;
          let s = i;
          if (l < len && heap[l] < heap[s]) s = l;
          if (r < len && heap[r] < heap[s]) s = r;
          if (s === i) break;
          const tmp = heap[i];
          heap[i] = heap[s];
          heap[s] = tmp;
          i = s;
        }
      }
      return top;
    };

    for (let i = 0; i < n; i++) {
      const x = arr[i];
      const prev = cnt.get(x);
      if (prev === undefined) {
        cnt.set(x, 1);
        push(x);
      } else {
        cnt.set(x, prev + 1);
      }
    }

    let ans = 0;
    let bigCnt = 0;
    while (heap.length > 0) {
      const x = pop();
      const c = cnt.get(x);
      if (c > 1) {
        const move = c - 1;
        ans += move;
        const nx = x + (x & -x);
        if (nx >= LIMIT) {
          bigCnt += move;
        } else {
          const prev = cnt.get(nx);
          if (prev === undefined) {
            cnt.set(nx, move);
            push(nx);
          } else {
            cnt.set(nx, prev + move);
          }
        }
      }
    }

    if (bigCnt > 1) {
      ans += (bigCnt * (bigCnt - 1)) / 2;
    }

    print(ans);
  }
}

solve();
printAll();
