const fs = require('fs');

function solve() {
  let content = '';
  try {
    content = fs.readFileSync(0, 'utf-8');
  } catch {}
  if (!content.trim()) {
    try {
      content = fs.readFileSync('input.txt', 'utf-8');
    } catch {}
  }
  const n = parseInt(content.trim(), 10);
  if (Number.isNaN(n)) return;
  let groups = [[1, n]];
  const rounds = [];
  while (true) {
    const team = [];
    const nextGroups = [];
    for (let i = 0; i < groups.length; i++) {
      const l = groups[i][0];
      const r = groups[i][1];
      if (l === r) continue;
      const mid = (l + r) >> 1;
      for (let x = l; x <= mid; x++) team.push(x);
      if (l < mid) nextGroups.push([l, mid]);
      if (mid + 1 < r) nextGroups.push([mid + 1, r]);
    }
    if (team.length === 0) break;
    rounds.push(team.length + ' ' + team.join(' '));
    groups = nextGroups;
  }
  const res = rounds.length + '\n' + rounds.join('\n');
  try {
    fs.writeFileSync('output.txt', res + '\n');
  } catch {}
  console.log(res);
}

solve();
