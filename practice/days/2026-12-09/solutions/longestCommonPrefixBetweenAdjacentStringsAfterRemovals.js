var longestCommonPrefix = function(words) {
    const n = words.length;
    const ans = new Array(n).fill(0);
    if (n <= 2) return ans;

    const lcp = (a, b) => {
        const len = Math.min(a.length, b.length);
        let i = 0;
        while (i < len && a.charCodeAt(i) === b.charCodeAt(i)) {
            i++;
        }
        return i;
    };

    const adj = new Int32Array(n - 1);
    for (let i = 0; i < n - 1; i++) {
        adj[i] = lcp(words[i], words[i + 1]);
    }

    const pref = new Int32Array(n - 1);
    pref[0] = adj[0];
    for (let i = 1; i < n - 1; i++) {
        pref[i] = Math.max(pref[i - 1], adj[i]);
    }

    const suff = new Int32Array(n - 1);
    suff[n - 2] = adj[n - 2];
    for (let i = n - 3; i >= 0; i--) {
        suff[i] = Math.max(suff[i + 1], adj[i]);
    }

    for (let i = 0; i < n; i++) {
        let best = 0;
        if (i >= 2 && pref[i - 2] > best) best = pref[i - 2];
        if (i <= n - 3 && suff[i + 1] > best) best = suff[i + 1];
        if (i >= 1 && i <= n - 2) {
            const bridge = lcp(words[i - 1], words[i + 1]);
            if (bridge > best) best = bridge;
        }
        ans[i] = best;
    }
    return ans;
};
