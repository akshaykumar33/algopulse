const fs = require('fs');
const buf = fs.readFileSync(0);
let pos = 0;
const len = buf.length;

function nextInt() {
  while (pos < len && buf[pos] <= 32) pos++;
  let res = 0;
  while (pos < len && buf[pos] > 32) {
    res = res * 10 + (buf[pos++] - 48);
  }
  return res;
}

const K = 46;

function solve() {
  const n = nextInt();
  const q = nextInt();
  let size = 1;
  while (size < n) size <<= 1;

  const data = new Int32Array(size * 2 * K);
  const lens = new Uint8Array(size * 2);

  for (let i = 0; i < n; i++) {
    const node = size + i;
    data[node * K] = nextInt();
    lens[node] = 1;
  }

  function mergeNode(parent, left, right) {
    const lLen = lens[left];
    const rLen = lens[right];
    const pOff = parent * K;
    const lOff = left * K;
    const rOff = right * K;
    let i = 0;
    let j = 0;
    let c = 0;
    while (c < K && (i < lLen || j < rLen)) {
      if (i < lLen && (j >= rLen || data[lOff + i] >= data[rOff + j])) {
        data[pOff + c++] = data[lOff + i++];
      } else {
        data[pOff + c++] = data[rOff + j++];
      }
    }
    lens[parent] = c;
  }

  for (let i = size - 1; i >= 1; i--) {
    mergeNode(i, i << 1, (i << 1) | 1);
  }

  const res = new Int32Array(K);
  const tmp = new Int32Array(K);
  let resLen = 0;

  function mergeIntoRes(node) {
    const nLen = lens[node];
    if (nLen === 0) return;
    const nOff = node * K;
    let i = 0;
    let j = 0;
    let c = 0;
    while (c < K && (i < resLen || j < nLen)) {
      if (i < resLen && (j >= nLen || res[i] >= data[nOff + j])) {
        tmp[c++] = res[i++];
      } else {
        tmp[c++] = data[nOff + j++];
      }
    }
    for (let x = 0; x < c; x++) res[x] = tmp[x];
    resLen = c;
  }

  const output = [];
  for (let qi = 0; qi < q; qi++) {
    const type = nextInt();
    if (type === 1) {
      const p = nextInt() - 1;
      const val = nextInt();
      let node = size + p;
      data[node * K] = val;
      lens[node] = 1;
      node >>= 1;
      while (node > 0) {
        mergeNode(node, node << 1, (node << 1) | 1);
        node >>= 1;
      }
    } else {
      let l = size + nextInt() - 1;
      let r = size + nextInt() - 1;
      resLen = 0;
      while (l <= r) {
        if (l & 1) {
          mergeIntoRes(l);
          l++;
        }
        if (!(r & 1)) {
          mergeIntoRes(r);
          r--;
        }
        l >>= 1;
        r >>= 1;
      }
      let ans = 0;
      for (let i = 0; i + 2 < resLen; i++) {
        if (res[i] < res[i + 1] + res[i + 2]) {
          ans = res[i] + res[i + 1] + res[i + 2];
          break;
        }
      }
      output.push(ans);
    }
  }
  console.log(output.join('\n'));
}

solve();
