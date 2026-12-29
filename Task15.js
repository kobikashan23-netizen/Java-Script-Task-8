function calculateTotal(p1, p2, p3, p4, p5) {

    let total = p1 + p2 + p3 + p4 + p5;

    return total;

}

function calculateFinalAmount(total, discountPercentage) {

    if (total > 10000) {

        let discount = total * discountPercentage / 100;

        return total - discount;

    }
    else {

        return total;

    }

}

let total = calculateTotal(3000, 2500, 2000, 1500, 2000);

let finalAmount = calculateFinalAmount(total, 10);

console.log("Total Price:", total);

console.log("Final Amount:", finalAmount);