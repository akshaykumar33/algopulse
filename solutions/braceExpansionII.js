var braceExpansionII = function(expression) {
    let i = 0;
    const n = expression.length;

    function parseExpr() {
        const res = new Set();
        while (true) {
            const term = parseTerm();
            for (const w of term) res.add(w);
            if (i < n && expression[i] === ',') {
                i++;
            } else {
                break;
            }
        }
        return res;
    }

    function parseTerm() {
        let cur = new Set(['']);
        while (i < n && expression[i] !== ',' && expression[i] !== '}') {
            const fac = parseFactor();
            const next = new Set();
            for (const a of cur) {
                for (const b of fac) {
                    next.add(a + b);
                }
            }
            cur = next;
        }
        return cur;
    }

    function parseFactor() {
        if (expression[i] === '{') {
            i++;
            const inner = parseExpr();
            i++;
            return inner;
        }
        let j = i;
        while (j < n && expression[j] >= 'a' && expression[j] <= 'z') j++;
        const word = expression.slice(i, j);
        i = j;
        return new Set([word]);
    }

    return Array.from(parseExpr()).sort((a, b) => (a < b ? -1 : a > b ? 1 : 0));
};
