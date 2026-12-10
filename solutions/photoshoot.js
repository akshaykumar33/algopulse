const fs = require('fs');
const buf = fs.readFileSync(0, 'utf-8');
let ptr = 0;
const len = buf.length;

function nextInt() {
  while (ptr < len && buf.charCodeAt(ptr) <= 32) ptr++;
  let res = 0;
  while (ptr < len) {
    const c = buf.charCodeAt(ptr);
    if (c < 48 || c > 57) break;
    res = res * 10 + (c - 48);
    ptr++;
  }
  return res;
}

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = nextInt();
  for (let t = 0; t < T; t++) {
    const n = nextInt();
    const a = new Int32Array(n);
    for (let i = 0; i < n; i++) a[i] = nextInt();

    const ans = new Int32Array(n);
    let l = 0;
    let r = n - 1;
    let hi = n;
    let ok = true;

    while (l < r) {
      const lo = hi - 1;
      const al = a[l];
      const ar = a[r];
      if ((al > 0 && al !== hi && al !== lo) || (ar > 0 && ar !== hi && ar !== lo)) {
        ok = false;
        break;
      }
      if (al === hi || ar === lo) {
        ans[l] = hi;
        ans[r] = lo;
      } else {
        ans[l] = lo;
        ans[r] = hi;
      }
      l++;
      r--;
      hi -= 2;
    }

    if (ok && l === r) {
      if (a[l] > 0 && a[l] !== 1) ok = false;
      else ans[l] = 1;
    }

    if (!ok) print(-1);
    else print(ans.join(' '));
  }
}

solve();
printAll();
