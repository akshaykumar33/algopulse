var uniqueLetterString = function(s) {
    const n = s.length;
    const last1 = new Int32Array(26).fill(-1);
    const last2 = new Int32Array(26).fill(-1);
    let ans = 0;
    for (let i = 0; i < n; i++) {
        const c = s.charCodeAt(i) - 65;
        if (last1[c] !== -1) {
            ans += (last1[c] - last2[c]) * (i - last1[c]);
        }
        last2[c] = last1[c];
        last1[c] = i;
    }
    for (let c = 0; c < 26; c++) {
        if (last1[c] !== -1) {
            ans += (last1[c] - last2[c]) * (n - last1[c]);
        }
    }
    return ans;
};
