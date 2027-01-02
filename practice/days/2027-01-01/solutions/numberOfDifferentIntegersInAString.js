var numDifferentIntegers = function(word) {
    const seen = new Set();
    const n = word.length;
    let i = 0;
    while (i < n) {
        const c = word.charCodeAt(i);
        if (c >= 48 && c <= 57) {
            let j = i;
            while (j < n) {
                const cc = word.charCodeAt(j);
                if (cc < 48 || cc > 57) break;
                j++;
            }
            let start = i;
            while (start < j - 1 && word.charCodeAt(start) === 48) {
                start++;
            }
            seen.add(word.slice(start, j));
            i = j;
        } else {
            i++;
        }
    }
    return seen.size;
};
