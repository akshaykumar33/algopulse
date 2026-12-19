var shortestSuperstring = function(words) {
    const n = words.length;
    const ov = Array.from({ length: n }, () => new Int32Array(n));
    for (let i = 0; i < n; i++) {
        for (let j = 0; j < n; j++) {
            if (i === j) continue;
            const maxL = Math.min(words[i].length, words[j].length);
            for (let k = maxL; k >= 0; k--) {
                if (words[i].endsWith(words[j].slice(0, k))) {
                    ov[i][j] = k;
                    break;
                }
            }
        }
    }
    const full = 1 << n;
    const dp = Array.from({ length: full }, () => new Int32Array(n).fill(-1));
    const parent = Array.from({ length: full }, () => new Int32Array(n).fill(-1));
    for (let i = 0; i < n; i++) dp[1 << i][i] = 0;
    for (let mask = 1; mask < full; mask++) {
        for (let j = 0; j < n; j++) {
            if (!((mask >> j) & 1) || dp[mask][j] === -1) continue;
            for (let k = 0; k < n; k++) {
                if ((mask >> k) & 1) continue;
                const nm = mask | (1 << k);
                const val = dp[mask][j] + ov[j][k];
                if (val > dp[nm][k]) {
                    dp[nm][k] = val;
                    parent[nm][k] = j;
                }
            }
        }
    }
    let last = 0;
    for (let i = 1; i < n; i++) if (dp[full - 1][i] > dp[full - 1][last]) last = i;
    const order = [];
    let mask = full - 1, cur = last;
    while (cur !== -1) {
        order.push(cur);
        const p = parent[mask][cur];
        mask ^= 1 << cur;
        cur = p;
    }
    order.reverse();
    let ans = words[order[0]];
    for (let i = 1; i < n; i++) {
        const prev = order[i - 1], curr = order[i];
        ans += words[curr].slice(ov[prev][curr]);
    }
    return ans;
};
