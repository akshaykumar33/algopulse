var Bank = function(balance) {
    this.n = balance.length;
    this.bal = new Array(this.n);
    for (let i = 0; i < this.n; i++) {
        this.bal[i] = BigInt(balance[i]);
    }
};

Bank.prototype.transfer = function(account1, account2, money) {
    if (account1 < 1 || account1 > this.n || account2 < 1 || account2 > this.n) return false;
    const m = BigInt(money);
    if (this.bal[account1 - 1] < m) return false;
    this.bal[account1 - 1] -= m;
    this.bal[account2 - 1] += m;
    return true;
};

Bank.prototype.deposit = function(account, money) {
    if (account < 1 || account > this.n) return false;
    this.bal[account - 1] += BigInt(money);
    return true;
};

Bank.prototype.withdraw = function(account, money) {
    if (account < 1 || account > this.n) return false;
    const m = BigInt(money);
    if (this.bal[account - 1] < m) return false;
    this.bal[account - 1] -= m;
    return true;
};
