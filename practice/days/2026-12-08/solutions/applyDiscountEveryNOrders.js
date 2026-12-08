var Cashier = function(n, discount, products, prices) {
    this.n = n;
    this.discount = discount;
    this.cnt = 0;
    this.priceMap = new Int32Array(201);
    for (let i = 0; i < products.length; i++) {
        this.priceMap[products[i]] = prices[i];
    }
};

Cashier.prototype.getBill = function(product, amount) {
    this.cnt++;
    let sub = 0;
    for (let i = 0; i < product.length; i++) {
        sub += this.priceMap[product[i]] * amount[i];
    }
    if (this.cnt % this.n === 0) {
        return sub * (100 - this.discount) / 100;
    }
    return sub;
};
