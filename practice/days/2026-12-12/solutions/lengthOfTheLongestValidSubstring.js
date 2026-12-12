var longestValidSubstring = function(word, forbidden) {
    const bad = new Set();
    let maxLen = 0;
    for (let i = 0; i < forbidden.length; i++) {
        const s = forbidden[i];
        if (s.length > maxLen) maxLen = s.length;
        let h = 0;
        for (let j = s.length - 1; j >= 0; j--) {
            h = h * 27 + (s.charCodeAt(j) - 96);
        }
        bad.add(h);
    }
    const n = word.length;
    let left = 0;
    let ans = 0;
    for (let right = 0; right < n; right++) {
        let h = 0;
        const limit = Math.max(left, right - maxLen + 1);
        for (let j = right; j >= limit; j--) {
            h = h * 27 + (word.charCodeAt(j) - 96);
            if (bad.has(h)) {
                left = j + 1;
                break;
            }
        }
        const cur = right - left + 1;
        if (cur > ans) ans = cur;
    }
    return ans;
};
