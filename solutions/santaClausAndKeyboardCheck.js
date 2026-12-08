const fs = require('fs');

function solve() {
  const input = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
  if (input.length === 1 && input[0] === '') return;
  const s = input[0];
  const t = input[1];
  const map = new Int32Array(26).fill(-1);
  for (let i = 0; i < s.length; i++) {
    const a = s.charCodeAt(i) - 97;
    const b = t.charCodeAt(i) - 97;
    if ((map[a] !== -1 && map[a] !== b) || (map[b] !== -1 && map[b] !== a)) {
      console.log(-1);
      return;
    }
    map[a] = b;
    map[b] = a;
  }
  const pairs = [];
  for (let c = 0; c < 26; c++) {
    if (map[c] > c) {
      pairs.push(String.fromCharCode(97 + c) + ' ' + String.fromCharCode(97 + map[c]));
    }
  }
  const out = [String(pairs.length)];
  for (let i = 0; i < pairs.length; i++) out.push(pairs[i]);
  console.log(out.join('\n'));
}

solve();
