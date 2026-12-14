var fullJustify = function(words, maxWidth) {
    const res = [];
    const n = words.length;
    let i = 0;
    while (i < n) {
        let lineLen = words[i].length;
        let j = i + 1;
        while (j < n && lineLen + 1 + words[j].length <= maxWidth) {
            lineLen += 1 + words[j].length;
            j++;
        }
        const count = j - i;
        let line = '';
        if (j === n || count === 1) {
            line = words[i];
            for (let k = i + 1; k < j; k++) {
                line += ' ' + words[k];
            }
            line += ' '.repeat(maxWidth - line.length);
        } else {
            let wordsLen = 0;
            for (let k = i; k < j; k++) wordsLen += words[k].length;
            const totalSpaces = maxWidth - wordsLen;
            const gaps = count - 1;
            const base = Math.floor(totalSpaces / gaps);
            const rem = totalSpaces % gaps;
            for (let k = i; k < j - 1; k++) {
                const sp = base + (k - i < rem ? 1 : 0);
                line += words[k] + ' '.repeat(sp);
            }
            line += words[j - 1];
        }
        res.push(line);
        i = j;
    }
    return res;
};
