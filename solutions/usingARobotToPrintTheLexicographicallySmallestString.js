var robotWithString = function(s) {
    const n = s.length;
    const suff = new Int32Array(n + 1);
    suff[n] = 26;
    for (let i = n - 1; i >= 0; i--) {
        const c = s.charCodeAt(i) - 97;
        suff[i] = c < suff[i + 1] ? c : suff[i + 1];
    }
    const stk = [];
    const out = [];
    for (let i = 0; i < n; i++) {
        stk.push(s.charCodeAt(i) - 97);
        while (stk.length > 0 && stk[stk.length - 1] <= suff[i + 1]) {
            out.push(String.fromCharCode(97 + stk.pop()));
        }
    }
    return out.join('');
};
