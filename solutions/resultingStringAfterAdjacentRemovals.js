var resultingString = function(s) {
    const stack = [];
    for (let i = 0; i < s.length; i++) {
        const c = s.charCodeAt(i);
        if (stack.length > 0) {
            const top = stack[stack.length - 1];
            const diff = c > top ? c - top : top - c;
            if (diff === 1 || diff === 25) {
                stack.pop();
                continue;
            }
        }
        stack.push(c);
    }
    let res = '';
    const CHUNK = 8192;
    for (let i = 0; i < stack.length; i += CHUNK) {
        res += String.fromCharCode(...stack.slice(i, i + CHUNK));
    }
    return res;
};
