var modifyString = function(s) {
    const arr = s.split('');
    const n = arr.length;
    for (let i = 0; i < n; i++) {
        if (arr[i] === '?') {
            const prev = i > 0 ? arr[i - 1] : '';
            const next = i + 1 < n ? arr[i + 1] : '';
            if (prev !== 'a' && next !== 'a') arr[i] = 'a';
            else if (prev !== 'b' && next !== 'b') arr[i] = 'b';
            else arr[i] = 'c';
        }
    }
    return arr.join('');
};
