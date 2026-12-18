var pathsWithMaxScore = function(board) {
    const n = board.length;
    const MOD = 1000000007;
    const score = Array.from({ length: n }, () => new Int32Array(n).fill(-1));
    const ways = Array.from({ length: n }, () => new Int32Array(n));
    score[n - 1][n - 1] = 0;
    ways[n - 1][n - 1] = 1;
    for (let i = n - 1; i >= 0; i--) {
        for (let j = n - 1; j >= 0; j--) {
            if ((i === n - 1 && j === n - 1) || board[i][j] === 'X') continue;
            let best = -1, cnt = 0;
            const dirs = [[1, 0], [0, 1], [1, 1]];
            for (const [dr, dc] of dirs) {
                const nr = i + dr, nc = j + dc;
                if (nr < n && nc < n && score[nr][nc] !== -1) {
                    if (score[nr][nc] > best) {
                        best = score[nr][nc];
                        cnt = ways[nr][nc];
                    } else if (score[nr][nc] === best) {
                        cnt = (cnt + ways[nr][nc]) % MOD;
                    }
                }
            }
            if (best !== -1) {
                const val = (i === 0 && j === 0) ? 0 : (board[i].charCodeAt(j) - 48);
                score[i][j] = best + val;
                ways[i][j] = cnt;
            }
        }
    }
    return score[0][0] === -1 ? [0, 0] : [score[0][0], ways[0][0]];
};
