const fs = require('fs');
const raw = fs.readFileSync(0, 'utf-8').trim();
const tokens = raw ? raw.split(/\s+/) : [];
let ptr = 0;

function solve() {
  if (ptr >= tokens.length) return;
  const f0 = 'What are you doing at the end of the world? Are you busy? Will you save us?';
  const A = 'What are you doing while sending "';
  const B = '"? Are you busy? Will you send "';
  const C = '"?';

  const aLen = BigInt(A.length);
  const bLen = BigInt(B.length);
  const extra = BigInt(A.length + B.length + C.length);

  const len = new Array(61);
  len[0] = BigInt(f0.length);
  for (let i = 1; i <= 60; i++) {
    len[i] = 2n * len[i - 1] + extra;
  }

  const q = parseInt(tokens[ptr++], 10);
  let ans = '';
  for (let qi = 0; qi < q; qi++) {
    let n = parseInt(tokens[ptr++], 10);
    let k = BigInt(tokens[ptr++]);

    if (n > 60) {
      const skip = BigInt(n - 60);
      if (k <= skip * aLen) {
        ans += A[Number((k - 1n) % aLen)];
        continue;
      }
      k -= skip * aLen;
      n = 60;
    }

    if (k > len[n]) {
      ans += '.';
      continue;
    }

    let ch = '';
    while (n > 0) {
      if (k <= aLen) {
        ch = A[Number(k - 1n)];
        break;
      }
      k -= aLen;
      if (k <= len[n - 1]) {
        n--;
        continue;
      }
      k -= len[n - 1];
      if (k <= bLen) {
        ch = B[Number(k - 1n)];
        break;
      }
      k -= bLen;
      if (k <= len[n - 1]) {
        n--;
        continue;
      }
      k -= len[n - 1];
      ch = C[Number(k - 1n)];
      break;
    }
    if (ch === '') ch = f0[Number(k - 1n)];
    ans += ch;
  }
  console.log(ans);
}

solve();
