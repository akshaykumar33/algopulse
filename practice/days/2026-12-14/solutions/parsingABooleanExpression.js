var parseBoolExpr = function(expression) {
    const stack = [];
    for (let i = 0; i < expression.length; i++) {
        const ch = expression[i];
        if (ch === ',') continue;
        if (ch !== ')') {
            stack.push(ch);
        } else {
            let hasT = false;
            let hasF = false;
            while (true) {
                const top = stack.pop();
                if (top === '(') break;
                if (top === 't') hasT = true;
                else hasF = true;
            }
            const op = stack.pop();
            if (op === '!') stack.push(hasF ? 't' : 'f');
            else if (op === '&') stack.push(hasF ? 'f' : 't');
            else stack.push(hasT ? 't' : 'f');
        }
    }
    return stack[0] === 't';
};
