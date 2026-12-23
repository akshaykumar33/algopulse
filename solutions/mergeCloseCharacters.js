var mergeCharacters = function(s, k) {
    const last = new Int32Array(26);
    last.fill(-1);
    const out = [];
    for (let i = 0; i < s.length; i++) {
        const code = s.charCodeAt(i) - 97;
        const pos = last[code];
        if (pos !== -1 && out.length - pos <= k) {
            continue;
        }
        last[code] = out.length;
        out.push(s[i]);
    }
    return out.join('');
};
