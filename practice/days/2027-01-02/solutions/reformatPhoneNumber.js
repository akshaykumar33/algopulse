var reformatNumber = function(number) {
    const digits = number.replace(/[ -]/g, '');
    const n = digits.length;
    const parts = [];
    let i = 0;
    while (n - i > 4) {
        parts.push(digits.slice(i, i + 3));
        i += 3;
    }
    if (n - i === 4) {
        parts.push(digits.slice(i, i + 2));
        parts.push(digits.slice(i + 2, i + 4));
    } else {
        parts.push(digits.slice(i));
    }
    return parts.join('-');
};
