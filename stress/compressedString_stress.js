const { execSync } = require('child_process');
const path = require('path');
const sol = path.join(__dirname, '../practice/days/2026-12-18/solutions/compressedString.js');
let inp = '', exp = [], T = 3000;
inp += T + '\n';
for (let t = 0; t < T; t++) {
  const k = 1 + Math.floor(Math.random() * 8);
  let s = '', prev = -1, lines = [];
  for (let i = 0; i < k; i++) {
    let ch; do ch = Math.floor(Math.random() * 3); while (ch === prev);
    prev = ch;
    const len = 1 + Math.floor(Math.random() * 3);
    s += String.fromCharCode(65 + ch).repeat(len);
    lines.push(String.fromCharCode(65 + ch) + ' ' + len);
  }
  inp += k + '\n' + lines.join('\n') + '\n';
  let c = 0;
  for (let i = 0; i < s.length; i++) for (let j = i; j < s.length; j++) { const u = s.slice(i, j + 1); if (u === [...u].reverse().join('')) c++; }
  exp.push(c);
}
const got = execSync(`node "${sol}"`, { input: inp }).toString().trim();
console.log(got === exp.join('\n') ? 'ok' : 'MISMATCH');
