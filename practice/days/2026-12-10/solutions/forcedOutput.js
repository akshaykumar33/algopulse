const fs = require('fs');
const buf = fs.readFileSync(0, 'utf-8');
let ptr = 0;
const len = buf.length;

function nextToken() {
  while (ptr < len && buf.charCodeAt(ptr) <= 32) ptr++;
  const start = ptr;
  while (ptr < len && buf.charCodeAt(ptr) > 32) ptr++;
  return buf.slice(start, ptr);
}

function nextInt() {
  return parseInt(nextToken(), 10);
}

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = nextInt();
  const c = new Array(T);
  for (let i = 0; i < T; i++) {
    const row = new Uint8Array(T);
    for (let j = 0; j < T; j++) {
      row[j] = nextToken() === 'YES' ? 1 : 0;
    }
    c[i] = row;
  }

  let found = -1;
  for (let i = 0; i < T; i++) {
    let ok = true;
    for (let j = 0; j < T; j++) {
      let eq = true;
      for (let k = 0; k < T; k++) {
        if (c[i][k] !== c[j][k]) {
          eq = false;
          break;
        }
      }
      if ((c[i][j] === 1) !== eq) {
        ok = false;
        break;
      }
    }
    if (ok) {
      found = i;
      break;
    }
  }

  if (found !== -1) {
    for (let j = 0; j < T; j++) {
      print(c[found][j] === 1 ? 'YES' : 'NO');
    }
  } else {
    for (let j = 0; j < T; j++) {
      print('NO');
    }
  }
}

solve();
printAll();
