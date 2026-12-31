var average = function(salary) {
    let sum = 0;
    let mn = salary[0];
    let mx = salary[0];
    for (let i = 0; i < salary.length; i++) {
        const v = salary[i];
        sum += v;
        if (v < mn) mn = v;
        if (v > mx) mx = v;
    }
    return (sum - mn - mx) / (salary.length - 2);
};
