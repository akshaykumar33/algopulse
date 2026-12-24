var appendCharacters = function(s, t) {
    let j = 0;
    const m = t.length;
    for (let i = 0; i < s.length && j < m; i++) {
        if (s[i] === t[j]) j++;
    }
    return m - j;
};
