const fs = require('fs');
const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;
const readInt = () => parseInt(tokens[ptr++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  if (tokens.length === 0 || tokens[0] === '') return;
  const k = readInt();
  const arr = tokens[ptr++].split('');
  const n = arr.length;
  const half = Math.floor((n - 1) / 2);
  const used = new Uint8Array(k);
  const freePairs = [];

  for (let i = 0; i <= half; i++) {
    const j = n - 1 - i;
    const a = arr[i];
    const b = arr[j];
    if (a !== '?' && b !== '?') {
      if (a !== b) {
        print('IMPOSSIBLE');
        return;
      }
      const code = a.charCodeAt(0) - 97;
      if (code < k) used[code] = 1;
    } else if (a !== '?') {
      arr[j] = a;
      const code = a.charCodeAt(0) - 97;
      if (code < k) used[code] = 1;
    } else if (b !== '?') {
      arr[i] = b;
      const code = b.charCodeAt(0) - 97;
      if (code < k) used[code] = 1;
    } else {
      freePairs.push(i);
    }
  }

  const missing = [];
  for (let c = 0; c < k; c++) {
    if (!used[c]) missing.push(String.fromCharCode(97 + c));
  }

  if (missing.length > freePairs.length) {
    print('IMPOSSIBLE');
    return;
  }

  const extra = freePairs.length - missing.length;
  for (let p = 0; p < freePairs.length; p++) {
    const idx = freePairs[p];
    const ch = p < extra ? 'a' : missing[p - extra];
    arr[idx] = ch;
    arr[n - 1 - idx] = ch;
  }

  print(arr.join(''));
}

solve();
printAll();
