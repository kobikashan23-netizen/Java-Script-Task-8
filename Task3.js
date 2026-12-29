function findlargest(a, b, c) {

    if (a >= b && a >= c) {
        return a;
    }
    else if (b >= a && b >= c) {
        return b;
    }
    else {
        return c;
    }

}

let result = findlargest(10, 30, 20);

console.log(result);