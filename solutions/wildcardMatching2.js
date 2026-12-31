const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const readInt = () => parseInt(data[ptr++], 10);
const readStr = () => data[ptr++];

function collapse(p) {
  let res = '';
  let prevStar = false;
  for (let i = 0; i < p.length; i++) {
    const ch = p[i];
    if (ch === '*') {
      if (!prevStar) res += ch;
      prevStar = true;
    } else {
      res += ch;
      prevStar = false;
    }
  }
  return res;
}

function match(w, p) {
  let wi = 0;
  let pi = 0;
  const wl = w.length;
  const pl = p.length;
  let starIdx = -1;
  let matchIdx = 0;

  while (wi < wl) {
    if (pi < pl && (p.charCodeAt(pi) === 63 || p.charCodeAt(pi) === w.charCodeAt(wi))) {
      wi++;
      pi++;
    } else if (pi < pl && p.charCodeAt(pi) === 42) {
      starIdx = pi++;
      matchIdx = wi;
    } else if (starIdx !== -1) {
      pi = starIdx + 1;
      wi = ++matchIdx;
    } else {
      return false;
    }
  }
  while (pi < pl && p.charCodeAt(pi) === 42) pi++;
  return pi === pl;
}

const output = [];

function solve() {
  const T = readInt();
  for (let tc = 0; tc < T; tc++) {
    const N = readInt();
    const Q = readInt();
    const words = new Array(N);
    const byLen = new Array(26);
    for (let i = 0; i <= 25; i++) byLen[i] = [];
    for (let i = 0; i < N; i++) {
      const w = readStr();
      words[i] = w;
      byLen[w.length].push(w);
    }

    const memo = new Map();
    for (let i = 0; i < Q; i++) {
      const rawP = readStr();
      const p = collapse(rawP);
      let cnt = memo.get(p);
      if (cnt === undefined) {
        cnt = 0;
        let hasStar = false;
        let reqLen = 0;
        for (let k = 0; k < p.length; k++) {
          if (p.charCodeAt(k) === 42) hasStar = true;
          else reqLen++;
        }
        if (hasStar) {
          for (let len = reqLen; len <= 25; len++) {
            const bucket = byLen[len];
            for (let j = 0; j < bucket.length; j++) {
              if (match(bucket[j], p)) cnt++;
            }
          }
        } else if (reqLen <= 25) {
          const bucket = byLen[reqLen];
          for (let j = 0; j < bucket.length; j++) {
            if (match(bucket[j], p)) cnt++;
          }
        }
        memo.set(p, cnt);
      }
      output.push(rawP + ' ' + cnt);
    }
    if (tc + 1 < T) output.push('');
  }
  console.log(output.join('\n'));
}

solve();
