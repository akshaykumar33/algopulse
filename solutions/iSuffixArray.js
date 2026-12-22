const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let inputIndex = 0;

const readInt = () => parseInt(input[inputIndex++], 10);
const readStr = () => input[inputIndex++];

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function buildSuffixArray(s) {
  const n = s.length;
  const sa = new Int32Array(n);
  const tmp = new Int32Array(n);
  let rnk = new Int32Array(n);
  let nrnk = new Int32Array(n);
  const maxC = Math.max(256, n + 1);
  const cnt = new Int32Array(maxC);

  let classes = 0;
  for (let i = 0; i < n; i++) {
    const ch = s.charCodeAt(i);
    sa[i] = i;
    rnk[i] = ch;
    if (ch > classes) classes = ch;
  }
  classes++;

  cnt.fill(0, 0, classes);
  for (let i = 0; i < n; i++) cnt[rnk[i]]++;
  for (let i = 1; i < classes; i++) cnt[i] += cnt[i - 1];
  for (let i = n - 1; i >= 0; i--) sa[--cnt[rnk[i]]] = i;

  for (let k = 1; k < n; k <<= 1) {
    classes = 0;
    for (let i = 0; i < n; i++) {
      if (rnk[i] > classes) classes = rnk[i];
    }
    classes++;

    let p = 0;
    for (let i = n - k; i < n; i++) tmp[p++] = i;
    for (let i = 0; i < n; i++) {
      if (sa[i] >= k) tmp[p++] = sa[i] - k;
    }

    cnt.fill(0, 0, classes);
    for (let i = 0; i < n; i++) cnt[rnk[tmp[i]]]++;
    for (let i = 1; i < classes; i++) cnt[i] += cnt[i - 1];
    for (let i = n - 1; i >= 0; i--) {
      sa[--cnt[rnk[tmp[i]]]] = tmp[i];
    }

    nrnk[sa[0]] = 0;
    let c = 0;
    for (let i = 1; i < n; i++) {
      const a = sa[i - 1];
      const b = sa[i];
      const r1a = rnk[a];
      const r1b = rnk[b];
      const r2a = a + k < n ? rnk[a + k] : -1;
      const r2b = b + k < n ? rnk[b + k] : -1;
      if (r1a !== r1b || r2a !== r2b) c++;
      nrnk[b] = c;
    }
    const sw = rnk;
    rnk = nrnk;
    nrnk = sw;
    if (c === n - 1) break;
  }

  return sa;
}

function solve() {
  if (input.length === 0 || input[0] === '') return;
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const s = readStr();
    const sa = buildSuffixArray(s);
    const res = [];
    for (let i = 0; i < n; i++) {
      if (sa[i] < n - 1) res.push(s[sa[i] + 1]);
    }
    print(res.join(''));
  }
}

solve();
printAll();
