"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let username = 'John';
let points = 32;
let active = true;
let age = 40;
const user = {
    name: "Alice",
    age: 30,
    isAdmin: true
};
let people = ['james, peter'];
// TypeScript knows these properties exist
console.log(people);
const uniqueKey = Symbol('description');
const obj = {
    [uniqueKey]: 'This is a unique property'
};
console.log(obj[uniqueKey]);
function add(x, y) {
    return x + y;
}
console.log(add(50, 80));
console.log(username, points, active, age);
let ourTuple;
// initialize correctly
ourTuple = [5, false, 'Coding God was here'];
// We have no type safety in our tuple for indexes 3+
ourTuple.push('Something new and wrong');
console.log(ourTuple);
const car = {
    type: "Toyota",
    model: "Corolla",
    year: 2009
};
let book;
function printStatusCode(code) {
    if (typeof code === "string") {
        console.log(`My status code is ${code.toUpperCase()}.`);
    }
    else {
        console.log(`My status code is ${code}.`);
    }
}
function getTime() {
    return new Date().getTime();
}
console.log(getTime());
function applyLoad({ name }) {
    return console.log();
}
//# sourceMappingURL=basics.js.map