var minimumLengthEncoding = function(words) {
    const set = new Set(words);
    for (const w of set) {
        for (let i = 1; i < w.length; i++) {
            set.delete(w.slice(i));
        }
    }
    let ans = 0;
    for (const w of set) {
        ans += w.length + 1;
    }
    return ans;
};
