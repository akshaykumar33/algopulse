var findAllConcatenatedWordsInADict = function(words) {
    let totalLen = 0;
    let maxLen = 0;
    const n = words.length;
    const order = new Int32Array(n);
    for (let i = 0; i < n; i++) {
        order[i] = i;
        const len = words[i].length;
        totalLen += len;
        if (len > maxLen) maxLen = len;
    }
    order.sort((a, b) => words[a].length - words[b].length);
    const next = new Int32Array((totalLen + 1) * 26);
    const isEnd = new Uint8Array(totalLen + 1);
    let nodes = 1;
    const isConcat = new Uint8Array(n);
    const dp = new Uint8Array(maxLen + 1);
    for (let idx = 0; idx < n; idx++) {
        const wi = order[idx];
        const w = words[wi];
        const len = w.length;
        if (nodes > 1 && len > 0) {
            dp.fill(0, 0, len + 1);
            dp[0] = 1;
            for (let i = 0; i < len; i++) {
                if (!dp[i]) continue;
                let cur = 0;
                for (let j = i; j < len; j++) {
                    cur = next[cur * 26 + (w.charCodeAt(j) - 97)];
                    if (cur === 0) break;
                    if (isEnd[cur]) dp[j + 1] = 1;
                }
                if (dp[len]) break;
            }
            if (dp[len]) {
                isConcat[wi] = 1;
                continue;
            }
        }
        let cur = 0;
        for (let i = 0; i < len; i++) {
            const c = w.charCodeAt(i) - 97;
            const pos = cur * 26 + c;
            if (next[pos] === 0) {
                next[pos] = nodes++;
            }
            cur = next[pos];
        }
        isEnd[cur] = 1;
    }
    const res = [];
    for (let i = 0; i < n; i++) {
        if (isConcat[i]) res.push(words[i]);
    }
    return res;
};
