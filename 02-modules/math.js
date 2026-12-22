// TOPIC: Share MANY things from a file, using an object

function add(a, b) { // a function with two inputs
  return a + b; // give back the sum
} // end of add

function subtract(a, b) { // another function
  return a - b; // give back the difference
} // end of subtract

const PI = 3.14; // values can be shared too, not only functions

module.exports = { add, subtract, PI }; // short for { add: add, subtract: subtract, PI: PI }
