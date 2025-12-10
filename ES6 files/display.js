import {add, multiply} from "./operations.js";

const a = 6;
const b = 7;
const result = multiply(a, b);

//check if it is even or odd
const type = (typeof result === "number" && result % 2 === 0)
    ? "Even Number"
    : "Odd Number";
console.log(`${a} × ${b} = ${result} (${type})`);

