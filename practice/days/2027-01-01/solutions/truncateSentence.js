var truncateSentence = function(s, k) {
    let spaces = 0;
    for (let i = 0; i < s.length; i++) {
        if (s.charCodeAt(i) === 32) {
            spaces++;
            if (spaces === k) return s.slice(0, i);
        }
    }
    return s;
};
