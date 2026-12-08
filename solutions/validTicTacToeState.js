var validTicTacToe = function(board) {
  let xCnt = 0;
  let oCnt = 0;
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 3; c++) {
      if (board[r][c] === 'X') xCnt++;
      else if (board[r][c] === 'O') oCnt++;
    }
  }
  if (xCnt !== oCnt && xCnt !== oCnt + 1) return false;
  const win = (ch) => {
    for (let i = 0; i < 3; i++) {
      if (board[i][0] === ch && board[i][1] === ch && board[i][2] === ch) return true;
      if (board[0][i] === ch && board[1][i] === ch && board[2][i] === ch) return true;
    }
    if (board[0][0] === ch && board[1][1] === ch && board[2][2] === ch) return true;
    if (board[0][2] === ch && board[1][1] === ch && board[2][0] === ch) return true;
    return false;
  };
  const xWin = win('X');
  const oWin = win('O');
  if (xWin && oWin) return false;
  if (xWin && xCnt !== oCnt + 1) return false;
  if (oWin && xCnt !== oCnt) return false;
  return true;
};

if (require.main === module) {
  const fs = require('fs');
  const raw = fs.readFileSync(0, 'utf-8').trim();
  if (raw) {
    const lines = raw.split(/\r?\n/).filter(Boolean);
    for (let i = 0; i < lines.length; i++) {
      console.log(JSON.stringify(validTicTacToe(JSON.parse(lines[i]))));
    }
  }
}

module.exports = validTicTacToe;
