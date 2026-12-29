function calculateDiscount(price, percentage) {

    let discount = (price * percentage) / 100;

    let finalPrice = price - discount;

    return finalPrice;

}

let result = calculateDiscount(1000, 10);

console.log(result);