const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\r?\n/);
let inputIndex = 0;

const readLine = () => input[inputIndex++];
const readInt = () => parseInt(readLine(), 10);
const readIntArray = () => readLine().trim().split(/\s+/).map(Number);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function push(heap, val) {
  let i = heap.length;
  heap.push(val);
  while (i > 0) {
    const p = (i - 1) >> 1;
    if (heap[p] >= heap[i]) break;
    const tmp = heap[p];
    heap[p] = heap[i];
    heap[i] = tmp;
    i = p;
  }
}

function pop(heap) {
  const top = heap[0];
  const last = heap.pop();
  if (heap.length > 0) {
    heap[0] = last;
    let i = 0;
    const len = heap.length;
    while (true) {
      const l = (i << 1) + 1;
      const r = l + 1;
      let best = i;
      if (l < len && heap[l] > heap[best]) best = l;
      if (r < len && heap[r] > heap[best]) best = r;
      if (best === i) break;
      const tmp = heap[i];
      heap[i] = heap[best];
      heap[best] = tmp;
      i = best;
    }
  }
  return top;
}

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const s = readIntArray();
    const heap = [];
    let ans = 0;
    for (let i = 0; i < n; i++) {
      if (s[i] > 0) {
        push(heap, s[i]);
      } else if (heap.length > 0) {
        ans += pop(heap);
      }
    }
    print(ans);
  }
}

solve();
printAll();
