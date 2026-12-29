function calculateFactorial(num) {

    let factorial = 1;

    for (let i = 1; i <= num; i++) {

        factorial = factorial * i;

    }

    return factorial;

}

let result = calculateFactorial(5);

console.log(result);