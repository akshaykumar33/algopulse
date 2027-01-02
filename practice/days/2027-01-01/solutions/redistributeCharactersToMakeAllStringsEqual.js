var makeEqual = function(words) {
    const n = words.length;
    const freq = new Int32Array(26);
    for (let i = 0; i < n; i++) {
        const w = words[i];
        for (let j = 0; j < w.length; j++) {
            freq[w.charCodeAt(j) - 97]++;
        }
    }
    for (let i = 0; i < 26; i++) {
        if (freq[i] % n !== 0) return false;
    }
    return true;
};
