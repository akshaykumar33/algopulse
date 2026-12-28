var numRookCaptures = function(board) {
  let rr = -1;
  let rc = -1;
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      if (board[r][c] === 'R') {
        rr = r;
        rc = c;
        break;
      }
    }
    if (rr !== -1) break;
  }
  const dirs = [[-1, 0], [1, 0], [0, -1], [0, 1]];
  let ans = 0;
  for (let d = 0; d < 4; d++) {
    let r = rr + dirs[d][0];
    let c = rc + dirs[d][1];
    while (r >= 0 && r < 8 && c >= 0 && c < 8) {
      if (board[r][c] === 'p') {
        ans++;
        break;
      }
      if (board[r][c] !== '.') break;
      r += dirs[d][0];
      c += dirs[d][1];
    }
  }
  return ans;
};

if (require.main === module) {
  const b1 = [
    ['.','.','.','.','.','.','.','.'],
    ['.','.','.','p','.','.','.','.'],
    ['.','.','.','R','.','.','.','p'],
    ['.','.','.','.','.','.','.','.'],
    ['.','.','.','.','.','.','.','.'],
    ['.','.','.','p','.','.','.','.'],
    ['.','.','.','.','.','.','.','.'],
    ['.','.','.','.','.','.','.','.']
  ];
  const b2 = [
    ['.','.','.','.','.','.','.','.'],
    ['.','p','p','p','p','p','.','.'],
    ['.','p','p','B','p','p','.','.'],
    ['.','p','B','R','B','p','.','.'],
    ['.','p','p','B','p','p','.','.'],
    ['.','p','p','p','p','p','.','.'],
    ['.','.','.','.','.','.','.','.'],
    ['.','.','.','.','.','.','.','.']
  ];
  const b3 = [
    ['.','.','.','.','.','.','.','.'],
    ['.','.','.','p','.','.','.','.'],
    ['.','.','.','p','.','.','.','.'],
    ['p','p','.','R','.','p','B','.'],
    ['.','.','.','.','.','.','.','.'],
    ['.','.','.','B','.','.','.','.'],
    ['.','.','.','p','.','.','.','.'],
    ['.','.','.','.','.','.','.','.']
  ];
  const tests = [
    { input: [b1], expected: 3 },
    { input: [b2], expected: 0 },
    { input: [b3], expected: 3 }
  ];
  let pass = 0;
  for (let i = 0; i < tests.length; i++) {
    const got = numRookCaptures(...tests[i].input);
    const ok = got === tests[i].expected;
    if (ok) pass++;
    else console.log('FAIL', i + 1, tests[i].expected, got);
  }
  console.log(`availableCapturesForRook: ${pass}/${tests.length} passed`);
  if (pass !== tests.length) process.exit(1);
}

module.exports = numRookCaptures;
