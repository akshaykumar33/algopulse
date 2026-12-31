var thousandSeparator = function(n) {
    const s = String(n);
    const out = [];
    let count = 0;
    for (let i = s.length - 1; i >= 0; i--) {
        if (count === 3) {
            out.push('.');
            count = 0;
        }
        out.push(s[i]);
        count++;
    }
    return out.reverse().join('');
};
