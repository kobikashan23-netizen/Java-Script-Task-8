function convertTemp(celsius) {

    let fahrenheit = (celsius * 9 / 5) + 32;

    return fahrenheit;

}

let result = convertTemp(30);

console.log(result);