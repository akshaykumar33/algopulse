var countOfAtoms = function(formula) {
    const n = formula.length;
    const stack = [new Map()];
    let i = 0;
    while (i < n) {
        if (formula[i] === '(') {
            stack.push(new Map());
            i++;
        } else if (formula[i] === ')') {
            i++;
            let mult = 0;
            while (i < n && formula[i] >= '0' && formula[i] <= '9') {
                mult = mult * 10 + (formula.charCodeAt(i++) - 48);
            }
            if (mult === 0) mult = 1;
            const top = stack.pop();
            const cur = stack[stack.length - 1];
            for (const [k, v] of top) {
                cur.set(k, (cur.get(k) || 0) + v * mult);
            }
        } else {
            let start = i++;
            while (i < n && formula[i] >= 'a' && formula[i] <= 'z') i++;
            const name = formula.slice(start, i);
            let cnt = 0;
            while (i < n && formula[i] >= '0' && formula[i] <= '9') {
                cnt = cnt * 10 + (formula.charCodeAt(i++) - 48);
            }
            if (cnt === 0) cnt = 1;
            const cur = stack[stack.length - 1];
            cur.set(name, (cur.get(name) || 0) + cnt);
        }
    }
    const keys = Array.from(stack[0].keys()).sort();
    let res = '';
    for (const k of keys) {
        const v = stack[0].get(k);
        res += k + (v > 1 ? v : '');
    }
    return res;
};
