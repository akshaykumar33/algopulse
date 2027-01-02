var replaceDigits = function(s) {
    const res = s.split('');
    for (let i = 1; i < res.length; i += 2) {
        res[i] = String.fromCharCode(res[i - 1].charCodeAt(0) + (res[i].charCodeAt(0) - 48));
    }
    return res.join('');
};
