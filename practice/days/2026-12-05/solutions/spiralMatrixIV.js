var spiralMatrix = function(m, n, head) {
  const grid = Array.from({ length: m }, () => new Array(n).fill(-1));
  const dr = [0, 1, 0, -1];
  const dc = [1, 0, -1, 0];
  let r = 0;
  let c = 0;
  let d = 0;
  let cur = head;
  while (cur !== null) {
    grid[r][c] = cur.val;
    cur = cur.next;
    if (cur === null) break;
    let nr = r + dr[d];
    let nc = c + dc[d];
    if (nr < 0 || nr >= m || nc < 0 || nc >= n || grid[nr][nc] !== -1) {
      d = (d + 1) & 3;
      nr = r + dr[d];
      nc = c + dc[d];
    }
    r = nr;
    c = nc;
  }
  return grid;
};
