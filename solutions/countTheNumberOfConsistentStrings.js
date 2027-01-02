var countConsistentStrings = function(allowed, words) {
    let allow = 0;
    for (let i = 0; i < allowed.length; i++) {
        allow |= 1 << (allowed.charCodeAt(i) - 97);
    }
    let ans = 0;
    for (let i = 0; i < words.length; i++) {
        const w = words[i];
        let ok = true;
        for (let j = 0; j < w.length; j++) {
            if ((allow & (1 << (w.charCodeAt(j) - 97))) === 0) {
                ok = false;
                break;
            }
        }
        if (ok) ans++;
    }
    return ans;
};
