const fs = require('fs');
const buf = fs.readFileSync(0);
let idx = 0;
const len = buf.length;

function readInt() {
  while (idx < len && buf[idx] <= 32) idx++;
  let sign = 1;
  if (idx < len && buf[idx] === 45) {
    sign = -1;
    idx++;
  }
  let val = 0;
  while (idx < len && buf[idx] > 32) {
    val = val * 10 + (buf[idx] - 48);
    idx++;
  }
  return val * sign;
}

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  if (len === 0) return;
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const k1 = readInt();
    const k2 = readInt();
    const k3 = readInt();

    const mins = new Int32Array(k3);
    let mSz = 1;
    mins[0] = 0;

    let best = new Int32Array(k3);
    let bSz = 0;
    const tmp = new Int32Array(k3);

    let pref = 0;
    for (let i = 0; i < n; i++) {
      pref += readInt();

      if (bSz < k3 || pref - mins[0] > best[bSz - 1]) {
        let p = 0;
        let q = 0;
        let r = 0;
        while (r < k3) {
          const hasB = p < bSz;
          const hasM = q < mSz;
          if (!hasB && !hasM) break;
          if (hasB && (!hasM || best[p] >= pref - mins[q])) {
            tmp[r++] = best[p++];
          } else {
            tmp[r++] = pref - mins[q++];
          }
        }
        for (let j = 0; j < r; j++) best[j] = tmp[j];
        bSz = r;
      }

      if (mSz < k3 || pref < mins[mSz - 1]) {
        let pos = mSz < k3 ? mSz++ : k3 - 1;
        while (pos > 0 && mins[pos - 1] > pref) {
          mins[pos] = mins[pos - 1];
          pos--;
        }
        mins[pos] = pref;
      }
    }

    print(best[k1 - 1] + ' ' + best[k2 - 1] + ' ' + best[k3 - 1]);
  }
}

solve();
printAll();
