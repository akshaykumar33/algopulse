var tictactoe = function(moves) {
  const rows = [0, 0, 0];
  const cols = [0, 0, 0];
  let diag = 0;
  let anti = 0;
  for (let i = 0; i < moves.length; i++) {
    const r = moves[i][0];
    const c = moves[i][1];
    const val = (i & 1) === 0 ? 1 : -1;
    rows[r] += val;
    cols[c] += val;
    if (r === c) diag += val;
    if (r + c === 2) anti += val;
    if (rows[r] === 3 || cols[c] === 3 || diag === 3 || anti === 3) return 'A';
    if (rows[r] === -3 || cols[c] === -3 || diag === -3 || anti === -3) return 'B';
  }
  return moves.length === 9 ? 'Draw' : 'Pending';
};
