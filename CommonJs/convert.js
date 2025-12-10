// convert.js

function convertCelsiusToFahrenheit(celsius) {
    const fahrenheit = (celsius * 9/5) + 32;

    let condition;
    if (celsius > 30) {
        condition = "Hot";
    } else if (celsius >= 15 && celsius <= 30) {
        condition = "Warm";
    } else {
        condition = "Cold";
    }

    return `${celsius}°C = ${fahrenheit}°F (${condition})`;
}

module.exports = convertCelsiusToFahrenheit;
