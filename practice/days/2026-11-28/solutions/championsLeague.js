const fs = require('fs');
const useFile = fs.existsSync('input.txt');
const input = fs.readFileSync(useFile ? 'input.txt' : 0, 'utf-8').trim().split(/\r?\n/);
let inputIndex = 0;
const readLine = () => input[inputIndex++];
const readInt = () => parseInt(readLine(), 10);
const readIntArray = () => readLine().trim().split(/\s+/).map(Number);
const output = [];
const print = (val) => output.push(val);
const printAll = () => {
  if (useFile) fs.writeFileSync('output.txt', output.join('\n') + '\n');
  else console.log(output.join('\n'));
};

function solve() {
  const n = readInt();
  let [x, a, b, c] = readIntArray();
  const teams = [];
  for (let i = 0; i < n; i++) {
    const [name, r] = readLine().trim().split(/\s+/);
    teams.push([name, Number(r)]);
  }
  teams.sort((p, q) => q[1] - p[1]);
  const m = n / 4;
  const bs = [];
  for (let i = 0; i < 4; i++) bs.push(teams.slice(i * m, (i + 1) * m));
  const gen = () => {
    x = (x * a + b) % c;
    return x;
  };
  for (let g = 0; g < m; g++) {
    print('Group ' + String.fromCharCode(65 + g) + ':');
    for (let i = 0; i < 4; i++) {
      let idx = 0;
      if (g < m - 1) idx = gen() % bs[i].length;
      print(bs[i][idx][0]);
      bs[i].splice(idx, 1);
    }
  }
}

solve();
printAll();
