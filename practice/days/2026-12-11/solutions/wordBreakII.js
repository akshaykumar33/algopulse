var wordBreak = function(s, wordDict) {
    const dict = new Set(wordDict);
    let maxLen = 0;
    for (let i = 0; i < wordDict.length; i++) {
        if (wordDict[i].length > maxLen) maxLen = wordDict[i].length;
    }
    const n = s.length;
    const memo = new Array(n + 1);
    memo[n] = [''];
    const dfs = (i) => {
        if (memo[i] !== undefined) return memo[i];
        const res = [];
        const limit = Math.min(n, i + maxLen);
        for (let j = i + 1; j <= limit; j++) {
            const w = s.slice(i, j);
            if (dict.has(w)) {
                const subs = dfs(j);
                for (let k = 0; k < subs.length; k++) {
                    res.push(subs[k].length === 0 ? w : w + ' ' + subs[k]);
                }
            }
        }
        memo[i] = res;
        return res;
    };
    return dfs(0);
};
