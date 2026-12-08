var maxDistance = function(moves) {
  let x = 0;
  let y = 0;
  let w = 0;
  for (let i = 0; i < moves.length; i++) {
    const c = moves[i];
    if (c === 'U') y++;
    else if (c === 'D') y--;
    else if (c === 'R') x++;
    else if (c === 'L') x--;
    else w++;
  }
  return Math.abs(x) + Math.abs(y) + w;
};
