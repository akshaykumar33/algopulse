var partitionLabels = function(s) {
    const n = s.length;
    const last = new Int32Array(26);
    for (let i = 0; i < n; i++) {
        last[s.charCodeAt(i) - 97] = i;
    }
    const ans = [];
    let start = 0;
    let end = 0;
    for (let i = 0; i < n; i++) {
        const l = last[s.charCodeAt(i) - 97];
        if (l > end) end = l;
        if (i === end) {
            ans.push(end - start + 1);
            start = i + 1;
        }
    }
    return ans;
};
