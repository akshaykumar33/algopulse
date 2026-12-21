var longestPrefix = function(s) {
    const n = s.length;
    const lps = new Int32Array(n);
    let len = 0;
    for (let i = 1; i < n; i++) {
        while (len > 0 && s.charCodeAt(i) !== s.charCodeAt(len)) {
            len = lps[len - 1];
        }
        if (s.charCodeAt(i) === s.charCodeAt(len)) {
            len++;
            lps[i] = len;
        }
    }
    return s.slice(0, lps[n - 1]);
};
