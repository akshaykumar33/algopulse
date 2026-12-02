var numberOfSubstrings = function(s, k) {
    const n = s.length;
    const freq = new Int32Array(26);
    let l = 0;
    let ans = 0;
    for (let r = 0; r < n; r++) {
        const c = s.charCodeAt(r) - 97;
        freq[c]++;
        while (freq[c] >= k) {
            freq[s.charCodeAt(l) - 97]--;
            l++;
        }
        ans += l;
    }
    return ans;
};
