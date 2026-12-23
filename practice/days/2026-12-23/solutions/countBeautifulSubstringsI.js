var beautifulSubstrings = function(s, k) {
    let d = 1;
    let rem = k;
    for (let p = 2; p * p <= rem; p++) {
        if (rem % p === 0) {
            let cnt = 0;
            while (rem % p === 0) {
                rem /= p;
                cnt++;
            }
            const need = (cnt + 1) >> 1;
            for (let i = 0; i < need; i++) d *= p;
        }
    }
    if (rem > 1) d *= rem;
    const mod = d * 2;
    const n = s.length;
    const freq = new Map();
    let pref = 0;
    let ans = 0;
    freq.set(n * mod, 1);
    for (let i = 1; i <= n; i++) {
        const ch = s.charCodeAt(i - 1);
        if (ch === 97 || ch === 101 || ch === 105 || ch === 111 || ch === 117) {
            pref++;
        } else {
            pref--;
        }
        const key = (pref + n) * mod + (i % mod);
        const c = freq.get(key) || 0;
        ans += c;
        freq.set(key, c + 1);
    }
    return ans;
};
