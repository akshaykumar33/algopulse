'use strict';

const fs = require('fs');

function isAmp(s) {
  let i = 0;
  while (i < s.length && s[i] === ' ') i++;
  return i < s.length && s[i] === '#';
}

function solve() {
  let raw = fs.readFileSync(0, 'utf8').replace(/\r/g, '');
  if (raw.endsWith('\n')) raw = raw.slice(0, -1);
  const lines = raw.split('\n');
  const out = [];
  let inBlock = false;
  let cur = '';
  for (let i = 0; i < lines.length; i++) {
    const s = lines[i];
    if (isAmp(s)) {
      if (inBlock) {
        out.push(cur);
        cur = '';
        inBlock = false;
      }
      out.push(s);
    } else {
      inBlock = true;
      cur += s.replace(/ /g, '');
    }
  }
  if (inBlock) out.push(cur);
  process.stdout.write(out.join('\n') + '\n');
}

solve();
