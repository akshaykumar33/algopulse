var spellchecker = function(wordlist, queries) {
    const devowel = (w) => w.toLowerCase().replace(/[aeiou]/g, '*');
    const exact = new Set(wordlist);
    const lowerMap = new Map();
    const vowelMap = new Map();
    for (let i = 0; i < wordlist.length; i++) {
        const w = wordlist[i];
        const lw = w.toLowerCase();
        if (!lowerMap.has(lw)) lowerMap.set(lw, w);
        const vw = devowel(w);
        if (!vowelMap.has(vw)) vowelMap.set(vw, w);
    }
    const ans = new Array(queries.length);
    for (let i = 0; i < queries.length; i++) {
        const q = queries[i];
        if (exact.has(q)) {
            ans[i] = q;
        } else {
            const lq = q.toLowerCase();
            if (lowerMap.has(lq)) {
                ans[i] = lowerMap.get(lq);
            } else {
                const vq = devowel(q);
                ans[i] = vowelMap.has(vq) ? vowelMap.get(vq) : "";
            }
        }
    }
    return ans;
};
