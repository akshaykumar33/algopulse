const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const s = toks[ptr++];
  const m = parseInt(toks[ptr++], 10);
  const len = s.length;
  const half = Math.floor(len / 2);
  const flip = new Uint8Array(half + 2);
  for (let i = 0; i < m; i++) {
    const a = parseInt(toks[ptr++], 10);
    flip[a - 1] ^= 1;
  }
  const arr = s.split('');
  let par = 0;
  for (let i = 0; i < half; i++) {
    par ^= flip[i];
    if (par) {
      const tmp = arr[i];
      arr[i] = arr[len - 1 - i];
      arr[len - 1 - i] = tmp;
    }
  }
  console.log(arr.join(''));
}

solve();
