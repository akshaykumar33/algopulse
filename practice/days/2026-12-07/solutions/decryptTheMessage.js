var decryptMessage = function(s) {
    const tokens = s.split(' ');
    const out = new Array(tokens.length);
    for (let i = 0; i < tokens.length; i++) {
        const parts = tokens[i].split('#');
        const word = parts[0];
        const shift = (+parts[1]) % 26;
        let dec = '';
        for (let j = 0; j < word.length; j++) {
            const c = word.charCodeAt(j) - 97;
            dec += String.fromCharCode(97 + ((c - shift + 26) % 26));
        }
        out[i] = dec;
    }
    return out.join(' ');
};
