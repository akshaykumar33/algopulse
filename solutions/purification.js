const fs = require('fs');
const raw = fs.readFileSync(0, 'utf-8').trim();
const tokens = raw ? raw.split(/\s+/) : [];
let idx = 0;

const readToken = () => tokens[idx++];
const readInt = () => parseInt(tokens[idx++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => {
  if (output.length > 0) console.log(output.join('\n'));
};

function solve() {
  if (tokens.length === 0) return;
  const n = readInt();
  const g = new Array(n);
  for (let i = 0; i < n; i++) g[i] = readToken();

  const rowCols = new Int32Array(n);
  let rowOk = true;
  for (let i = 0; i < n; i++) {
    let found = -1;
    for (let j = 0; j < n; j++) {
      if (g[i][j] === '.') {
        found = j;
        break;
      }
    }
    if (found === -1) {
      rowOk = false;
      break;
    }
    rowCols[i] = found;
  }
  if (rowOk) {
    for (let i = 0; i < n; i++) {
      print((i + 1) + ' ' + (rowCols[i] + 1));
    }
    return;
  }

  const colRows = new Int32Array(n);
  let colOk = true;
  for (let j = 0; j < n; j++) {
    let found = -1;
    for (let i = 0; i < n; i++) {
      if (g[i][j] === '.') {
        found = i;
        break;
      }
    }
    if (found === -1) {
      colOk = false;
      break;
    }
    colRows[j] = found;
  }
  if (colOk) {
    for (let j = 0; j < n; j++) {
      print((colRows[j] + 1) + ' ' + (j + 1));
    }
    return;
  }

  print(-1);
}

solve();
printAll();
