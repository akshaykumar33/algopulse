var findWords = function(board, words) {
    let maxNodes = 1;
    for (let i = 0; i < words.length; i++) maxNodes += words[i].length;
    const next = new Int32Array(maxNodes * 26);
    const wordId = new Int32Array(maxNodes);
    wordId.fill(-1);
    const cnt = new Int32Array(maxNodes);
    let nodes = 1;
    for (let i = 0; i < words.length; i++) {
        const w = words[i];
        let u = 0;
        cnt[0]++;
        for (let j = 0; j < w.length; j++) {
            const c = w.charCodeAt(j) - 97;
            const idx = u * 26 + c;
            let v = next[idx];
            if (v === 0) {
                v = nodes++;
                next[idx] = v;
            }
            u = v;
            cnt[u]++;
        }
        wordId[u] = i;
    }
    const m = board.length;
    const n = board[0].length;
    const grid = new Int32Array(m * n);
    for (let r = 0; r < m; r++) {
        for (let c = 0; c < n; c++) {
            grid[r * n + c] = board[r][c].charCodeAt(0) - 97;
        }
    }
    const res = [];
    const dfs = (pos, u) => {
        const ch = grid[pos];
        const v = next[u * 26 + ch];
        if (v === 0 || cnt[v] === 0) return 0;
        let found = 0;
        if (wordId[v] !== -1) {
            res.push(words[wordId[v]]);
            wordId[v] = -1;
            found++;
        }
        if (cnt[v] > found) {
            grid[pos] = -1;
            const r = (pos / n) | 0;
            const c = pos - r * n;
            if (r > 0 && grid[pos - n] !== -1) found += dfs(pos - n, v);
            if (r + 1 < m && grid[pos + n] !== -1 && cnt[v] > found) found += dfs(pos + n, v);
            if (c > 0 && grid[pos - 1] !== -1 && cnt[v] > found) found += dfs(pos - 1, v);
            if (c + 1 < n && grid[pos + 1] !== -1 && cnt[v] > found) found += dfs(pos + 1, v);
            grid[pos] = ch;
        }
        if (found > 0) cnt[v] -= found;
        return found;
    };
    for (let pos = 0; pos < m * n; pos++) {
        if (cnt[0] === res.length) break;
        dfs(pos, 0);
    }
    return res;
};
