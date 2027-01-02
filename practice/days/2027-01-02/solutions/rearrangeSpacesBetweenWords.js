var reorderSpaces = function(text) {
    let spaces = 0;
    for (let i = 0; i < text.length; i++) {
        if (text[i] === ' ') spaces++;
    }
    const words = text.trim().split(/\s+/);
    if (words.length === 1) {
        return words[0] + ' '.repeat(spaces);
    }
    const gaps = words.length - 1;
    const each = Math.floor(spaces / gaps);
    const rem = spaces % gaps;
    return words.join(' '.repeat(each)) + ' '.repeat(rem);
};
