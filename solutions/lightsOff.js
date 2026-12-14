const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

const output = [];

function simLastRow(board, n, r0) {
  const maskAll = (1 << n) - 1;
  let cur = board[0];
  let prev = 0;
  for (let r = 0; r < n; r++) {
    const press = r === 0 ? r0 : prev;
    cur ^= press ^ ((press << 1) & maskAll) ^ (press >>> 1);
    prev = cur;
    if (r + 1 < n) {
      cur = board[r + 1] ^ press;
    }
  }
  return prev;
}

function solveBoard(board, n) {
  const zeros = new Int32Array(n);
  const delta = new Int32Array(n);
  for (let j = 0; j < n; j++) {
    delta[j] = simLastRow(zeros, n, 1 << j);
  }
  const f0 = simLastRow(board, n, 0);
  const mat = new Int32Array(n);
  const rhs = new Uint8Array(n);
  for (let r = 0; r < n; r++) {
    let rowMask = 0;
    for (let c = 0; c < n; c++) {
      if ((delta[c] >>> r) & 1) rowMask |= 1 << c;
    }
    mat[r] = rowMask;
    rhs[r] = (f0 >>> r) & 1;
  }
  const pivotRow = new Int32Array(n).fill(-1);
  let row = 0;
  for (let col = 0; col < n && row < n; col++) {
    let sel = -1;
    for (let r = row; r < n; r++) {
      if ((mat[r] >>> col) & 1) {
        sel = r;
        break;
      }
    }
    if (sel === -1) continue;
    const tmpM = mat[row];
    mat[row] = mat[sel];
    mat[sel] = tmpM;
    const tmpR = rhs[row];
    rhs[row] = rhs[sel];
    rhs[sel] = tmpR;
    for (let r = 0; r < n; r++) {
      if (r !== row && ((mat[r] >>> col) & 1)) {
        mat[r] ^= mat[row];
        rhs[r] ^= rhs[row];
      }
    }
    pivotRow[col] = row;
    row++;
  }
  let r0 = 0;
  for (let col = 0; col < n; col++) {
    if (pivotRow[col] !== -1 && rhs[pivotRow[col]]) {
      r0 |= 1 << col;
    }
  }
  const maskAll = (1 << n) - 1;
  const moves = [];
  let cur = board[0];
  let prev = 0;
  for (let r = 0; r < n; r++) {
    const press = r === 0 ? r0 : prev;
    for (let c = 0; c < n; c++) {
      if ((press >>> c) & 1) {
        moves.push((r + 1) + ' ' + (c + 1));
      }
    }
    cur ^= press ^ ((press << 1) & maskAll) ^ (press >>> 1);
    prev = cur;
    if (r + 1 < n) {
      cur = board[r + 1] ^ press;
    }
  }
  output.push(String(moves.length));
  for (let i = 0; i < moves.length; i++) output.push(moves[i]);
}

function solve() {
  if (input.length === 0 || input[0] === '') return;
  const T = parseInt(input[ptr++], 10);
  for (let t = 0; t < T; t++) {
    const n = parseInt(input[ptr++], 10);
    const board = new Int32Array(n);
    for (let r = 0; r < n; r++) {
      const line = input[ptr++];
      let mask = 0;
      for (let c = 0; c < n; c++) {
        if (line.charCodeAt(c) === 49) mask |= 1 << c;
      }
      board[r] = mask;
    }
    solveBoard(board, n);
  }
}

solve();
console.log(output.join('\n'));
