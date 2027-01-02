var halvesAreAlike = function(s) {
    const vowels = 'aeiouAEIOU';
    const half = s.length >> 1;
    let diff = 0;
    for (let i = 0; i < half; i++) {
        if (vowels.includes(s[i])) diff++;
        if (vowels.includes(s[i + half])) diff--;
    }
    return diff === 0;
};
