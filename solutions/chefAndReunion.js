const fs = require('fs');
const data = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let idx = 0;

const readInt = () => parseInt(data[idx++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  if (data.length === 0 || data[0] === '') return;
  const n = readInt();
  const m = new Int32Array(n);
  const f = new Int32Array(n);
  const ord = new Int32Array(n);
  for (let i = 0; i < n; i++) {
    m[i] = readInt();
    f[i] = readInt();
    ord[i] = i;
  }
  ord.sort((a, b) => m[a] - m[b]);
  const arr = new Int32Array(n);
  const tmp = new Int32Array(n);
  for (let i = 0; i < n; i++) arr[i] = f[ord[i]];

  let ans = 0;
  for (let width = 1; width < n; width <<= 1) {
    for (let left = 0; left < n; left += width << 1) {
      const mid = Math.min(left + width, n);
      const right = Math.min(left + (width << 1), n);
      let i = left;
      let j = mid;
      let k = left;
      while (i < mid && j < right) {
        if (arr[i] <= arr[j]) {
          tmp[k++] = arr[i++];
        } else {
          ans += mid - i;
          tmp[k++] = arr[j++];
        }
      }
      while (i < mid) tmp[k++] = arr[i++];
      while (j < right) tmp[k++] = arr[j++];
    }
    for (let i = 0; i < n; i++) arr[i] = tmp[i];
  }
  print(ans);
}

solve();
printAll();
