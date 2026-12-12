var distinctEchoSubstrings = function(text) {
    const n = text.length;
    const M1 = 1000000007;
    const M2 = 8388593;
    const B = 31;
    const half = n >> 1;
    let ans = 0;
    let p1 = 1;
    let p2 = 1;
    for (let len = 1; len <= half; len++) {
        p1 = (p1 * B) % M1;
        p2 = (p2 * B) % M2;
        let h1 = 0;
        let h2 = 0;
        let cnt = 0;
        const seen = new Set();
        for (let i = 0; i < n - len; i++) {
            const c = text.charCodeAt(i) - 96;
            h1 = (h1 * B + c) % M1;
            h2 = (h2 * B + c) % M2;
            if (i >= len) {
                const old = text.charCodeAt(i - len) - 96;
                h1 = (h1 - (old * p1) % M1 + M1) % M1;
                h2 = (h2 - (old * p2) % M2 + M2) % M2;
            }
            if (text.charCodeAt(i) === text.charCodeAt(i + len)) {
                cnt++;
            } else {
                cnt = 0;
            }
            if (cnt >= len) {
                seen.add(h1 * 8388608 + h2);
            }
        }
        ans += seen.size;
    }
    return ans;
};
