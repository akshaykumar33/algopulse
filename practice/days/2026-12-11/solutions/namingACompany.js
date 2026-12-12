var distinctNames = function(ideas) {
    const groups = Array.from({ length: 26 }, () => new Set());
    for (let i = 0; i < ideas.length; i++) {
        const s = ideas[i];
        groups[s.charCodeAt(0) - 97].add(s.slice(1));
    }
    let ans = 0;
    for (let i = 0; i < 26; i++) {
        const si = groups[i];
        if (si.size === 0) continue;
        for (let j = i + 1; j < 26; j++) {
            const sj = groups[j];
            if (sj.size === 0) continue;
            let mutual = 0;
            if (si.size <= sj.size) {
                for (const suf of si) {
                    if (sj.has(suf)) mutual++;
                }
            } else {
                for (const suf of sj) {
                    if (si.has(suf)) mutual++;
                }
            }
            ans += 2 * (si.size - mutual) * (sj.size - mutual);
        }
    }
    return ans;
};
