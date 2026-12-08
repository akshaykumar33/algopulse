var partitionString = function(s) {
    const seen = new Set();
    const ans = [];
    let cur = '';
    for (let i = 0; i < s.length; i++) {
        cur += s[i];
        if (!seen.has(cur)) {
            seen.add(cur);
            ans.push(cur);
            cur = '';
        }
    }
    return ans;
};
