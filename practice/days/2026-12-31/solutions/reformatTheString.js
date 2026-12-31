var reformat = function(s) {
    const letters = [];
    const digits = [];
    for (let i = 0; i < s.length; i++) {
        const c = s[i];
        if (c >= '0' && c <= '9') digits.push(c);
        else letters.push(c);
    }
    if (Math.abs(letters.length - digits.length) > 1) return '';
    const first = letters.length >= digits.length ? letters : digits;
    const second = letters.length >= digits.length ? digits : letters;
    const res = [];
    for (let i = 0; i < first.length; i++) {
        res.push(first[i]);
        if (i < second.length) res.push(second[i]);
    }
    return res.join('');
};
