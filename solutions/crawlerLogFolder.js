var minOperations = function(logs) {
    let depth = 0;
    for (let i = 0; i < logs.length; i++) {
        const op = logs[i];
        if (op === '../') {
            if (depth > 0) depth--;
        } else if (op !== './') {
            depth++;
        }
    }
    return depth;
};
