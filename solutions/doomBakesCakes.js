const fs = require('fs');

const data = fs.readFileSync(0, 'utf-8');
let pos = 0;
const len = data.length;

function nextInt() {
  while (pos < len && data.charCodeAt(pos) <= 32) pos++;
  let res = 0;
  while (pos < len) {
    const c = data.charCodeAt(pos);
    if (c <= 32) break;
    res = res * 10 + (c - 48);
    pos++;
  }
  return res;
}

function nextStr() {
  while (pos < len && data.charCodeAt(pos) <= 32) pos++;
  const start = pos;
  while (pos < len && data.charCodeAt(pos) > 32) pos++;
  return data.slice(start, pos);
}

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const t = nextInt();
  for (let tc = 0; tc < t; tc++) {
    const k = nextInt();
    const s = nextStr();
    const n = s.length;

    if (n === 1) {
      print(s[0] === '?' ? '0' : s[0]);
      continue;
    }

    if (k === 1) {
      print('NO');
      continue;
    }

    let conflict = false;
    for (let i = 0; i < n; i++) {
      const nxt = (i + 1) % n;
      if (s[i] !== '?' && s[nxt] !== '?' && s[i] === s[nxt]) {
        conflict = true;
        break;
      }
    }
    if (conflict) {
      print('NO');
      continue;
    }

    if (k === 2) {
      if (n & 1) {
        print('NO');
        continue;
      }
      let ok0 = true;
      let ok1 = true;
      for (let i = 0; i < n; i++) {
        if (s[i] !== '?') {
          const c = s.charCodeAt(i) - 48;
          if (c !== (i & 1)) ok0 = false;
          if (c !== ((i & 1) ^ 1)) ok1 = false;
        }
      }
      if (!ok0 && !ok1) {
        print('NO');
      } else {
        const start = ok0 ? 0 : 1;
        let res = '';
        for (let i = 0; i < n; i++) res += String((i & 1) ^ start);
        print(res);
      }
      continue;
    }

    const arr = s.split('');
    for (let i = 0; i < n; i++) {
      if (arr[i] !== '?') continue;
      const prv = arr[(i - 1 + n) % n];
      const nxt = arr[(i + 1) % n];
      for (let d = 0; d < k; d++) {
        const ch = String(d);
        if (ch !== prv && ch !== nxt) {
          arr[i] = ch;
          break;
        }
      }
    }
    print(arr.join(''));
  }
}

solve();
printAll();
