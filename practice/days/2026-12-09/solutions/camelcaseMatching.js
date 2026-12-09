var camelMatch = function(queries, pattern) {
    const pLen = pattern.length;
    const ans = new Array(queries.length);
    for (let k = 0; k < queries.length; k++) {
        const q = queries[k];
        let j = 0;
        let ok = true;
        for (let i = 0; i < q.length; i++) {
            const c = q[i];
            if (j < pLen && c === pattern[j]) {
                j++;
            } else if (c >= 'A' && c <= 'Z') {
                ok = false;
                break;
            }
        }
        ans[k] = ok && j === pLen;
    }
    return ans;
};
