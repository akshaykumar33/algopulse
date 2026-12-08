const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
const n = +data[0];
const s = data[1];
function tryColor(target) {
  const arr = s.split('');
  const ops = [];
  for (let i = 0; i < n - 1; i++) {
    if (arr[i] !== target) {
      arr[i] = target;
      arr[i + 1] = arr[i + 1] === 'B' ? 'W' : 'B';
      ops.push(i + 1);
    }
  }
  return arr[n - 1] === target ? ops : null;
}
const res = tryColor('B') || tryColor('W');
if (!res) {
  console.log('-1');
} else {
  console.log(res.length + (res.length ? '\n' + res.join(' ') : ''));
}
