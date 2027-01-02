var maxLengthBetweenEqualCharacters = function(s) {
    const first = new Int32Array(26);
    first.fill(-1);
    let ans = -1;
    for (let i = 0; i < s.length; i++) {
        const c = s.charCodeAt(i) - 97;
        if (first[c] === -1) {
            first[c] = i;
        } else {
            const len = i - first[c] - 1;
            if (len > ans) ans = len;
        }
    }
    return ans;
};
