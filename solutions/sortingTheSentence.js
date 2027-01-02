var sortSentence = function(s) {
    const parts = s.split(' ');
    const res = new Array(parts.length);
    for (let i = 0; i < parts.length; i++) {
        const w = parts[i];
        const idx = w.charCodeAt(w.length - 1) - 49;
        res[idx] = w.slice(0, -1);
    }
    return res.join(' ');
};
