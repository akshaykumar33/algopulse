var beautifulSubstrings = function(s, k) {
    let m = 1;
    let rem = k;
    for (let p = 2; p * p <= rem; p++) {
        if (rem % p === 0) {
            let cnt = 0;
            while (rem % p === 0) {
                rem = (rem / p) | 0;
                cnt++;
            }
            const need = (cnt + 1) >> 1;
            for (let t = 0; t < need; t++) m *= p;
        }
    }
    if (rem > 1) m *= rem;
    const mod = 2 * m;

    const map = new Map();
    map.set(0, 1);
    let bal = 0;
    let ans = 0;
    for (let i = 0; i < s.length; i++) {
        const ch = s.charCodeAt(i);
        if (ch === 97 || ch === 101 || ch === 105 || ch === 111 || ch === 117) {
            bal++;
        } else {
            bal--;
        }
        const key = bal * mod + ((i + 1) % mod);
        const prev = map.get(key) || 0;
        ans += prev;
        map.set(key, prev + 1);
    }
    return ans;
};
